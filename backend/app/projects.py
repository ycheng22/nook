from datetime import UTC, datetime, timedelta
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Response
from markdown_it import MarkdownIt
from sqlalchemy.dialects.postgresql import insert
from sqlmodel import Session, col, delete, func, or_, select

from app.auth import IsOwner, owner_only
from app.db import Database
from app.models import MAX_PINNED, Comment, Like, Project, ProjectImage
from app.schemas import (
    CommentIn,
    CommentOut,
    LikeOut,
    PinOut,
    ProjectDetail,
    ProjectOut,
)
from app.visitor import KnownVisitor, Visitor

router = APIRouter(prefix="/api/projects", tags=["projects"])
markdown = MarkdownIt("commonmark", {"html": False})

COMMENTS_PER_HOUR = 3
MAX_WAITING_COMMENTS = 50


def find(db: Session, slug: str) -> Project:
    # A database can't store \x00, so asking for it would be an error instead of a 404
    project = None
    if "\x00" not in slug:
        project = db.exec(select(Project).where(Project.slug == slug)).first()
    if not project:
        raise HTTPException(404, "There is no project with this name")
    return project


def count(table: type[Like] | type[Comment], *conditions):
    return (
        select(func.count())
        .select_from(table)
        .where(table.project_id == Project.id, *conditions)
        .scalar_subquery()
    )


def select_projects(visitor: UUID | None):
    """Every project with its numbers, in one trip to the database."""
    return (
        select(
            Project,
            ProjectImage.hash,
            count(Like),
            count(Like, Like.visitor_id == visitor),
            count(Comment, col(Comment.approved_at).is_not(None)),
        )
        .join(ProjectImage)
        .order_by(
            col(Project.pinned_at).asc().nulls_last(), col(Project.published_on).desc()
        )
    )


def describe(row) -> dict:
    project, image_hash, likes, my_likes, comment_count = row
    return project.model_dump() | {
        "image": f"/api/projects/{project.slug}/image?v={image_hash}",
        "likes": likes,
        "liked": my_likes > 0,
        "comment_count": comment_count,
    }


def comment_out(comment: Comment) -> CommentOut:
    return CommentOut(
        id=comment.id,
        author=comment.author_name,
        body=comment.body,
        created_at=comment.created_at,
        pending=comment.approved_at is None,
    )


@router.get("")
def list_projects(db: Database, visitor: KnownVisitor) -> list[ProjectOut]:
    return [describe(row) for row in db.exec(select_projects(visitor))]


@router.get("/{slug}")
def get_project(
    slug: str, db: Database, visitor: KnownVisitor, owner: IsOwner
) -> ProjectDetail:
    project = find(db, slug)
    row = db.exec(select_projects(visitor).where(Project.id == project.id)).one()
    comments = (
        select(Comment)
        .where(Comment.project_id == project.id)
        .order_by(col(Comment.created_at), col(Comment.id))
    )
    if not owner:
        # A waiting comment is only shown to the owner and to the visitor who wrote it
        approved = col(Comment.approved_at).is_not(None)
        comments = comments.where(or_(approved, Comment.visitor_id == visitor))
    return describe(row) | {
        "body_html": markdown.render(project.body),
        "comments": [comment_out(comment) for comment in db.exec(comments)],
    }


@router.get("/{slug}/image")
def get_image(slug: str, db: Database, v: str = "") -> Response:
    image = db.get_one(ProjectImage, find(db, slug).id)
    # A new picture gets a new address, so this one can be kept for a year
    current = v == image.hash
    headers = (
        {"Cache-Control": "public, max-age=31536000, immutable"} if current else {}
    )
    return Response(image.data, media_type=image.content_type, headers=headers)


@router.put("/{slug}/like")
def like(slug: str, db: Database, visitor: Visitor) -> LikeOut:
    project = find(db, slug)
    # Liking twice is not an error, it still counts once
    db.exec(
        insert(Like)
        .values(project_id=project.id, visitor_id=visitor)
        .on_conflict_do_nothing()
    )
    db.commit()
    return LikeOut(likes=count_likes(db, project), liked=True)


@router.delete("/{slug}/like")
def unlike(slug: str, db: Database, visitor: Visitor) -> LikeOut:
    project = find(db, slug)
    db.exec(
        delete(Like).where(
            col(Like.project_id) == project.id, col(Like.visitor_id) == visitor
        )
    )
    db.commit()
    return LikeOut(likes=count_likes(db, project), liked=False)


def count_likes(db: Session, project: Project) -> int:
    query = select(func.count()).select_from(Like).where(Like.project_id == project.id)
    return db.exec(query).one()


@router.put("/{slug}/pin", dependencies=[Depends(owner_only)])
def pin(slug: str, db: Database) -> PinOut:
    project = find(db, slug)
    # Locks the projects, so two pins at the same moment are counted one after the other
    rows = db.exec(
        select(Project.id, Project.pinned_at).order_by(Project.id).with_for_update()
    )
    pinned = {id: pinned_at for id, pinned_at in rows if pinned_at}
    if project.id in pinned:
        return PinOut(pinned_at=pinned[project.id])
    if len(pinned) >= MAX_PINNED:
        raise HTTPException(
            409, f"{MAX_PINNED} projects are already pinned. Unpin one first."
        )
    project.pinned_at = now = datetime.now(UTC)
    db.commit()
    return PinOut(pinned_at=now)


@router.delete("/{slug}/pin", dependencies=[Depends(owner_only)])
def unpin(slug: str, db: Database) -> PinOut:
    find(db, slug).pinned_at = None
    db.commit()
    return PinOut(pinned_at=None)


@router.post("/{slug}/comments", status_code=201)
def add_comment(
    slug: str, new: CommentIn, db: Database, visitor: Visitor, owner: IsOwner
) -> CommentOut:
    project = find(db, slug)
    if not owner:
        check_limits(db, visitor)

    now = datetime.now(UTC)
    comment = Comment(
        project_id=project.id,
        visitor_id=visitor,
        author_name=new.author,
        body=new.body,
        created_at=now,
        # The owner doesn't have to approve their own comment
        approved_at=now if owner else None,
    )
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment_out(comment)


def check_limits(db: Session, visitor: UUID):
    an_hour_ago = datetime.now(UTC) - timedelta(hours=1)
    recent = select(func.count(col(Comment.id))).where(
        Comment.visitor_id == visitor, Comment.created_at > an_hour_ago
    )
    if db.exec(recent).one() >= COMMENTS_PER_HOUR:
        raise HTTPException(
            429,
            f"You can send {COMMENTS_PER_HOUR} comments an hour. Please try again later.",
        )
    waiting = select(func.count(col(Comment.id))).where(
        col(Comment.approved_at).is_(None)
    )
    if db.exec(waiting).one() >= MAX_WAITING_COMMENTS:
        raise HTTPException(
            429, "Too many comments are waiting for approval. Please try again later."
        )
