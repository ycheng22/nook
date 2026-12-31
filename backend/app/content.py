"""Reads the project files in content/projects."""

from datetime import date
from pathlib import Path

import yaml
from pydantic import BaseModel

FOLDER = Path(__file__).parents[2] / "content" / "projects"


class ProjectFile(BaseModel):
    slug: str
    title: str
    summary: str
    body: str
    tags: list[str]
    icon: str
    icon_color: str
    icon_background: str
    published_on: date
    pinned: bool = False


def read_project(path: Path) -> ProjectFile:
    # The part between the two lines of dashes is YAML, the rest is the text
    _, top, body = path.read_text(encoding="utf-8").split("---\n", 2)
    return ProjectFile(slug=path.stem, body=body.strip(), **yaml.safe_load(top))


def read_projects() -> list[ProjectFile]:
    projects = [read_project(path) for path in FOLDER.glob("*.md")]
    return sorted(projects, key=lambda p: p.published_on, reverse=True)
