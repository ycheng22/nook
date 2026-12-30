"""What the API sends and accepts. The frontend has the same names in projects.ts."""

from datetime import datetime
from typing import Annotated

from pydantic import AfterValidator, BaseModel, StringConstraints


def no_null_character(text: str) -> str:
    if "\x00" in text:
        raise ValueError("This text contains a character that can't be saved")
    return text


def Text(max_length: int):
    return Annotated[
        str,
        StringConstraints(strip_whitespace=True, min_length=1, max_length=max_length),
        AfterValidator(no_null_character),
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


class LikeOut(BaseModel):
    likes: int
    liked: bool


class ProjectOut(LikeOut):
    slug: str
    title: str
    summary: str
    tags: list[str]
    icon: str
    icon_color: str
    icon_background: str
    image: str
    pinned: bool
    comment_count: int


class ProjectDetail(ProjectOut):
    body_html: str
    comments: list[CommentOut]
