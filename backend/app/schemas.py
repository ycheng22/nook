"""What the API sends and accepts. The frontend has the same names in projects.ts."""

from datetime import datetime
from typing import Annotated

from pydantic import BaseModel, StringConstraints


def Text(max_length: int):
    return Annotated[
        str,
        StringConstraints(strip_whitespace=True, min_length=1, max_length=max_length),
    ]


class CommentIn(BaseModel):
    author: Text(40)
    body: Text(280)


class CommentOut(BaseModel):
    id: int
    author: str
    body: str
    created_at: datetime
    pending: bool


# Enough to count the waiting comments and to link to them
class WaitingComment(BaseModel):
    id: int
    project: str


class LikeOut(BaseModel):
    likes: int
    liked: bool


class PinOut(BaseModel):
    pinned_at: datetime | None


class ProjectOut(LikeOut):
    slug: str
    title: str
    summary: str
    tags: list[str]
    icon: str
    icon_color: str
    icon_background: str
    image: str
    pinned_at: datetime | None
    comment_count: int


class ProjectDetail(ProjectOut):
    body_html: str
    comments: list[CommentOut]


class Me(BaseModel):
    user: str | None
    is_owner: bool


class AskStatus(BaseModel):
    available: bool


class Question(BaseModel):
    question: Text(200)


# The project is the slug of the one the answer comes from, or empty without an answer
class Answer(BaseModel):
    answer: str
    project: str | None
