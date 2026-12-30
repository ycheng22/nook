import hashlib
from datetime import UTC, datetime
from uuid import UUID

from fastapi import APIRouter, HTTPException, Response
from markdown_it import MarkdownIt

from app.content import IMAGE_TYPES, ProjectFile, find_image, read_projects
from app.schemas import CommentIn, CommentOut, LikeOut, ProjectDetail, ProjectOut
from app.visitor import KnownVisitor, Visitor

router = APIRouter(prefix="/api/projects", tags=["projects"])
markdown = MarkdownIt("commonmark", {"html": False})

# Everything lives in memory for now: restart the server and likes and comments are gone
projects = {project.slug: project for project in read_projects()}
images = {slug: find_image(slug) for slug in projects}
likes: dict[str, set[UUID]] = {slug: set() for slug in projects}
comments: dict[str, list[tuple[UUID, CommentOut]]] = {slug: [] for slug in projects}


def find(slug: str) -> ProjectFile:
    if slug not in projects:
        raise HTTPException(404, "There is no project with this name")
    return projects[slug]


def image_hash(slug: str) -> str:
    return hashlib.sha256(images[slug].read_bytes()).hexdigest()[:16]


def describe(project: ProjectFile, visitor: UUID | None) -> dict:
    slug = project.slug
    return project.model_dump() | {
        "image": f"/api/projects/{slug}/image?v={image_hash(slug)}",
        "likes": len(likes[slug]),
        "liked": visitor in likes[slug],
        "comment_count": sum(not comment.pending for _, comment in comments[slug]),
    }


@router.get("")
def list_projects(visitor: KnownVisitor) -> list[ProjectOut]:
    pinned = [p for p in projects.values() if p.pinned]
    others = [p for p in reversed(projects.values()) if not p.pinned]
    return [describe(project, visitor) for project in pinned + others]


@router.get("/{slug}")
def get_project(slug: str, visitor: KnownVisitor) -> ProjectDetail:
    project = find(slug)
    return describe(project, visitor) | {
        "body_html": markdown.render(project.body),
        # A waiting comment is only shown to the visitor who wrote it
        "comments": [c for who, c in comments[slug] if not c.pending or who == visitor],
    }


@router.get("/{slug}/image")
def get_image(slug: str, v: str = "") -> Response:
    find(slug)
    # A new picture gets a new address, so this one can be kept for a year
    current = v == image_hash(slug)
    headers = (
        {"Cache-Control": "public, max-age=31536000, immutable"} if current else {}
    )
    path = images[slug]
    return Response(
        path.read_bytes(), media_type=IMAGE_TYPES[path.suffix], headers=headers
    )


@router.put("/{slug}/like")
def like(slug: str, visitor: Visitor) -> LikeOut:
    find(slug)
    likes[slug].add(visitor)
    return LikeOut(likes=len(likes[slug]), liked=True)


@router.delete("/{slug}/like")
def unlike(slug: str, visitor: Visitor) -> LikeOut:
    find(slug)
    likes[slug].discard(visitor)
    return LikeOut(likes=len(likes[slug]), liked=False)


@router.post("/{slug}/comments", status_code=201)
def add_comment(slug: str, new: CommentIn, visitor: Visitor) -> CommentOut:
    find(slug)
    comment = CommentOut(
        id=sum(len(c) for c in comments.values()) + 1,
        author=new.author,
        body=new.body,
        created_at=datetime.now(UTC),
        pending=True,
    )
    comments[slug].append((visitor, comment))
    return comment
