"""The database tables. After a change here, create a migration (see README.md)."""

from datetime import date, datetime
from uuid import UUID

from sqlalchemy import ARRAY, DateTime, LargeBinary, Text, func
from sqlmodel import Field, SQLModel


def created_at():
    return Field(
        sa_type=DateTime(timezone=True), sa_column_kwargs={"server_default": func.now()}
    )


def project_id(**options):
    return Field(foreign_key="projects.id", ondelete="CASCADE", **options)


MAX_PINNED = 3


class Project(SQLModel, table=True):
    __tablename__ = "projects"

    id: int | None = Field(default=None, primary_key=True)
    slug: str = Field(unique=True, sa_type=Text)
    title: str = Field(sa_type=Text)
    summary: str = Field(sa_type=Text)
    body: str = Field(sa_type=Text)
    tags: list[str] = Field(sa_type=ARRAY(Text))
    icon: str = Field(sa_type=Text)
    icon_color: str = Field(sa_type=Text)
    icon_background: str = Field(sa_type=Text)
    published_on: date
    # Empty means not pinned. The time decides the order on the homepage.
    pinned_at: datetime | None = Field(default=None, sa_type=DateTime(timezone=True))


# In a table of its own, so reading the project list doesn't read every picture
class ProjectImage(SQLModel, table=True):
    __tablename__ = "project_images"

    project_id: int = project_id(primary_key=True)
    content_type: str = Field(sa_type=Text)
    data: bytes = Field(sa_type=LargeBinary)
    hash: str = Field(sa_type=Text)


# The two keys together mean one like for each visitor and project
class Like(SQLModel, table=True):
    __tablename__ = "likes"

    project_id: int = project_id(primary_key=True)
    visitor_id: UUID = Field(primary_key=True)
    created_at: datetime = created_at()


class Comment(SQLModel, table=True):
    __tablename__ = "comments"

    id: int | None = Field(default=None, primary_key=True)
    project_id: int = project_id(index=True)
    visitor_id: UUID
    author_name: str = Field(max_length=40)
    body: str = Field(max_length=280)
    created_at: datetime = created_at()
    # Empty means the owner has not approved it yet
    approved_at: datetime | None = Field(default=None, sa_type=DateTime(timezone=True))


# One row for each question, to count them. What people ask is not kept.
class AskLog(SQLModel, table=True):
    __tablename__ = "ask_log"

    id: int | None = Field(default=None, primary_key=True)
    created_at: datetime = created_at()
