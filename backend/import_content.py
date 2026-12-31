"""Copies content/projects into the database: uv run python import_content.py

Run it again after a change. Likes, comments and pins are left alone, and a project
whose file is gone stays in the database until you delete it there.
"""

import hashlib
import sys
from datetime import UTC, datetime
from pathlib import Path

from sqlmodel import Session, select

from app.content import IMAGE_TYPES, ContentError, find_image, read_projects
from app.db import engine
from app.models import MAX_PINNED, Project, ProjectImage

MAX_BYTES = 300_000


def read_image(path: Path) -> dict:
    data = path.read_bytes()
    if len(data) > MAX_BYTES:
        raise ContentError(
            f"{path.name}: {len(data) // 1000} KB is too large. "
            "Make it smaller than 300 KB first, for example on squoosh.app."
        )
    return {
        "content_type": IMAGE_TYPES[path.suffix],
        "data": data,
        "hash": hashlib.sha256(data).hexdigest()[:16],
    }


def main():
    # Read every file first: a mistake in one of them changes nothing in the database
    files = [(file, read_image(find_image(file.slug))) for file in read_projects()]

    print(f"Database: {engine.url.host}")
    with Session(engine) as db:
        saved = {project.slug: project for project in db.exec(select(Project))}
        free_pins = MAX_PINNED - sum(p.pinned_at is not None for p in saved.values())
        for file, image in files:
            values = file.model_dump(exclude={"pinned"})
            project = saved.pop(file.slug, None)
            print(f"  {'updated' if project else 'new':8} {file.slug}")
            if project:
                project.sqlmodel_update(values)
            else:
                project = Project(**values)
                # Only for a new project. Later on, pinning happens on the site.
                if file.pinned and free_pins > 0:
                    project.pinned_at = datetime.now(UTC)
                    free_pins -= 1
            db.add(project)
            db.flush()
            db.merge(ProjectImage(project_id=project.id, **image))
        db.commit()

    print(f"Done: {len(files)} projects.")
    for slug in saved:
        print(
            f"Note: {slug} is in the database, but its file is gone. Nothing was deleted."
        )


if __name__ == "__main__":
    try:
        main()
    except ContentError as error:
        sys.exit(f"Nothing was changed. {error}")
