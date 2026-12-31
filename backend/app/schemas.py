"""What the API sends and accepts. The names are the ones in API.md."""

from pydantic import BaseModel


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
