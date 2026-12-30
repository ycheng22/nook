"""What the owner does with comments. Visitors send them in projects.py."""

from datetime import UTC, datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, col, select

from app.auth import owner_only
from app.db import Database
from app.models import Comment, Project
from app.schemas import WaitingComment

router = APIRouter(
    prefix="/api/comments", tags=["comments"], dependencies=[Depends(owner_only)]
)


def find(db: Session, comment_id: int) -> Comment:
    comment = db.exec(select(Comment).where(Comment.id == comment_id)).first()
    if not comment:
        raise HTTPException(404, "This comment is already gone")
    return comment


@router.get("/pending")
def list_pending(db: Database) -> list[WaitingComment]:
    rows = db.exec(
        select(Comment.id, Project.slug)
        .join(Project)
        .where(col(Comment.approved_at).is_(None))
        .order_by(col(Comment.created_at), col(Comment.id))
    )
    return [WaitingComment(id=id, project=slug) for id, slug in rows]


@router.put("/{comment_id}/approval", status_code=204)
def approve(comment_id: int, db: Database):
    comment = find(db, comment_id)
    comment.approved_at = comment.approved_at or datetime.now(UTC)
    db.commit()


@router.delete("/{comment_id}", status_code=204)
def remove(comment_id: int, db: Database):
    db.delete(find(db, comment_id))
    db.commit()
