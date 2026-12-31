"""What the API sends and accepts. The names are the ones in API.md."""

from typing import Annotated

from pydantic import BaseModel, StringConstraints


# Spaces at both ends are cut off first, so spaces alone count as empty
def Text(max_length: int):
    return Annotated[
        str,
        StringConstraints(strip_whitespace=True, min_length=1, max_length=max_length),
    ]


class Comment(BaseModel):
    author: Text(40)
    body: Text(280)


class Likes(BaseModel):
    likes: int
    liked: bool


class ProjectOut(Likes):
    slug: str
    title: str
    summary: str
    tags: list[str]
    image: str
    icon: str
    icon_color: str
    icon_background: str
    pinned: bool


class ProjectDetail(ProjectOut):
    body: str
    comments: list[Comment]


class AskStatus(BaseModel):
    available: bool


class Question(BaseModel):
    question: Text(200)


# The project is the slug of the one the answer comes from, or empty without an answer
class Answer(BaseModel):
    answer: str
    project: str | None
