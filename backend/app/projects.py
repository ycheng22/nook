from fastapi import APIRouter, HTTPException

from app.content import read_projects
from app.schemas import Comment, Likes, ProjectDetail, ProjectOut

router = APIRouter(prefix="/api/projects", tags=["projects"])

projects = {project.slug: project for project in read_projects()}
# Kept in memory for now: restart the API and they are gone.
# The API can't tell visitors apart yet, so a project has one like or none.
liked: set[str] = set()
comments: dict[str, list[Comment]] = {slug: [] for slug in projects}


def check(slug: str):
    if slug not in projects:
        raise HTTPException(404, "There is no project with this name")


def count_likes(slug: str) -> Likes:
    return Likes(likes=1 if slug in liked else 0, liked=slug in liked)


def describe(slug: str) -> dict:
    return {
        **projects[slug].model_dump(),
        **count_likes(slug).model_dump(),
        "image": f"/covers/{slug}.png",
        "comments": comments[slug],
    }


@router.get("")
def list_projects() -> list[ProjectOut]:
    return [describe(slug) for slug in projects]


@router.get("/{slug}")
def get_project(slug: str) -> ProjectDetail:
    check(slug)
    return describe(slug)


@router.put("/{slug}/like")
def like(slug: str) -> Likes:
    check(slug)
    liked.add(slug)
    return count_likes(slug)


@router.delete("/{slug}/like")
def unlike(slug: str) -> Likes:
    check(slug)
    liked.discard(slug)
    return count_likes(slug)


@router.post("/{slug}/comments", status_code=201)
def add_comment(slug: str, comment: Comment) -> Comment:
    check(slug)
    comments[slug].append(comment)
    return comment
