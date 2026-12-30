"""Reads the project files in content/projects."""

import re
from datetime import date
from pathlib import Path

import yaml
from pydantic import BaseModel, ConfigDict, ValidationError

FOLDER = Path(__file__).parents[2] / "content" / "projects"
IMAGE_TYPES = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
}


class ContentError(Exception):
    pass


class ProjectFile(BaseModel):
    # A misspelled name at the top of a file is an error, not silently skipped
    model_config = ConfigDict(extra="forbid")

    slug: str
    title: str
    summary: str
    body: str
    tags: list[str] = []
    icon: str
    icon_color: str
    icon_background: str
    published_on: date
    pinned: bool = False


def read_project(path: Path) -> ProjectFile:
    if not re.fullmatch(r"[a-z0-9-]+", path.stem):
        raise ContentError(
            f"{path.name}: use only lowercase letters, numbers and dashes in the name"
        )
    parts = path.read_text(encoding="utf-8").split("---\n", 2)
    if len(parts) != 3 or parts[0].strip():
        raise ContentError(f"{path.name}: the file must start with a block between ---")
    try:
        return ProjectFile(
            slug=path.stem, body=parts[2].strip(), **yaml.safe_load(parts[1])
        )
    except ValidationError as error:
        problems = [f"{e['loc'][0]}: {e['msg']}" for e in error.errors()]
        raise ContentError(f"{path.name}: {'; '.join(problems)}") from error
    except (yaml.YAMLError, TypeError, ValueError) as error:
        raise ContentError(f"{path.name}: {error}") from error


def read_projects() -> list[ProjectFile]:
    projects = [read_project(path) for path in FOLDER.glob("*.md")]
    return sorted(projects, key=lambda p: p.published_on)


def find_image(slug: str) -> Path:
    for path in FOLDER.iterdir():
        if path.stem == slug and path.suffix in IMAGE_TYPES:
            return path
    raise ContentError(f"{slug}: no .png, .jpg or .webp with the same name")
