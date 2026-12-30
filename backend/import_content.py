"""Copies content/projects into the database: uv run python import_content.py

Run it again after a change. Likes, comments and pins are left alone, and a project
whose file is gone stays in the database until you delete it there.
"""

import hashlib
import io
import sys
from datetime import UTC, datetime
from pathlib import Path

from PIL import Image, UnidentifiedImageError
from sqlmodel import Session, select

from app.content import IMAGE_TYPES, ContentError, find_image, read_projects
from app.db import engine
from app.models import MAX_PINNED, Project, ProjectImage

MAX_BYTES = 300_000
MAX_WIDTH = 1600


def read_image(path: Path) -> tuple[str, bytes]:
    """The picture as it is, or a smaller WebP version when the file is too large."""
    data = path.read_bytes()
    try:
        with Image.open(io.BytesIO(data)) as image:
            image.load()
            if Image.MIME.get(image.format) != IMAGE_TYPES[path.suffix]:
                raise ContentError(f"{path.name}: this is really a {image.format} file")
            if len(data) <= MAX_BYTES:
                return IMAGE_TYPES[path.suffix], data
            image = image.convert("RGBA" if image.has_transparency_data else "RGB")
    except (UnidentifiedImageError, OSError) as error:
        raise ContentError(f"{path.name}: this picture can't be opened") from error

    image.thumbnail((MAX_WIDTH, MAX_WIDTH * 2))
    for quality in (85, 70, 55, 40):
        small = io.BytesIO()
        image.save(small, "WEBP", quality=quality)
        if small.tell() <= MAX_BYTES:
            return "image/webp", small.getvalue()
    raise ContentError(f"{path.name}: still over 300 KB after making it smaller")


def main():
    # Read every file first: a mistake in one of them changes nothing in the database
    files = [(file, read_image(find_image(file.slug))) for file in read_projects()]

    print(f"Database: {engine.url.host}")
    with Session(engine) as db:
        saved = {project.slug: project for project in db.exec(select(Project))}
        free_pins = MAX_PINNED - sum(p.pinned_at is not None for p in saved.values())
        for file, (content_type, data) in files:
            values = file.model_dump(exclude={"pinned"})
            project = saved.pop(file.slug, None)
            is_new = project is None
            if is_new:
                # Only for a new project. Later on, pinning happens on the site.
                pinned = file.pinned and free_pins > 0
                free_pins -= pinned
                pinned_at = datetime.now(UTC) if pinned else None
                project = Project(**values, pinned_at=pinned_at)
                db.add(project)
                db.flush()
            else:
                project.sqlmodel_update(values)
            changed = db.is_modified(project)

            picture = {
                "content_type": content_type,
                "data": data,
                "hash": hashlib.sha256(data).hexdigest()[:16],
            }
            image = db.get(ProjectImage, project.id)
            if image is None:
                db.add(ProjectImage(project_id=project.id, **picture))
            elif image.hash != picture["hash"]:
                image.sqlmodel_update(picture)
                changed = True

            status = "new" if is_new else "changed" if changed else "same"
            print(f"  {status:8} {file.slug}")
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
