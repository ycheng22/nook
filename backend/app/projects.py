from fastapi import APIRouter

from app.content import read_projects
from app.schemas import Likes, ProjectDetail, ProjectOut

router = APIRouter(prefix="/api/projects", tags=["projects"])

projects = {project.slug: project for project in read_projects()}
# Kept in memory for now: restart the API and the likes are gone.
# The API can't tell visitors apart yet, so a project has one like or none.
liked: set[str] = set()


def count_likes(slug: str) -> Likes:
    return Likes(likes=1 if slug in liked else 0, liked=slug in liked)


def describe(slug: str) -> dict:
    return {
        **projects[slug].model_dump(),
        **count_likes(slug).model_dump(),
        "image": f"/covers/{slug}.png",
    }


@router.get("")
def list_projects() -> list[ProjectOut]:
    return [describe(slug) for slug in projects]


@router.get("/{slug}")
def get_project(slug: str) -> ProjectDetail:
    return describe(slug)


@router.put("/{slug}/like")
def like(slug: str) -> Likes:
    liked.add(slug)
    return count_likes(slug)


@router.delete("/{slug}/like")
def unlike(slug: str) -> Likes:
    liked.discard(slug)
    return count_likes(slug)
