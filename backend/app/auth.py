"""Signing in with GitHub, and who may manage the site."""

from typing import Annotated

from authlib.integrations.starlette_client import OAuth, OAuthError
from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.responses import RedirectResponse
from httpx2 import HTTPError

from app.schemas import Me
from app.settings import settings

router = APIRouter(prefix="/api", tags=["sign in"])

oauth = OAuth()
oauth.register(
    "github",
    client_id=settings.github_client_id,
    client_secret=settings.github_client_secret,
    authorize_url="https://github.com/login/oauth/authorize",
    access_token_url="https://github.com/login/oauth/access_token",
    api_base_url="https://api.github.com/",
)


def current_user(request: Request) -> dict | None:
    return request.session.get("user")


CurrentUser = Annotated[dict | None, Depends(current_user)]


# Anyone with a GitHub account can sign in. Only one of them is the owner.
def is_owner(user: CurrentUser) -> bool:
    return bool(
        user and settings.owner_github_id and user["id"] == settings.owner_github_id
    )


IsOwner = Annotated[bool, Depends(is_owner)]


def owner_only(user: CurrentUser, owner: IsOwner):
    if not user:
        raise HTTPException(401, "Please sign in first")
    if not owner:
        raise HTTPException(403, "Only the owner of this site can do this")


@router.get("/me")
def me(user: CurrentUser, owner: IsOwner) -> Me:
    return Me(user=user["name"] if user else None, is_owner=owner)


@router.get("/auth/login")
async def login(request: Request):
    if not settings.github_client_id:
        raise HTTPException(503, "GitHub sign-in is not set up. See README.md.")
    # The browser only knows the frontend address, so GitHub must send people back there
    return await oauth.github.authorize_redirect(
        request, f"{settings.site_url}/api/auth/callback"
    )


@router.get("/auth/callback")
async def callback(request: Request):
    try:
        token = await oauth.github.authorize_access_token(request)
        response = await oauth.github.get("user", token=token)
        response.raise_for_status()
    except (OAuthError, HTTPError):
        # Also when someone presses Cancel on GitHub
        return RedirectResponse(f"{settings.site_url}/projects?signin=failed")
    profile = response.json()
    # The id stays the same when someone changes their GitHub name
    request.session["user"] = {"id": str(profile["id"]), "name": profile["login"]}
    return RedirectResponse(f"{settings.site_url}/projects")


@router.post("/auth/logout", status_code=204)
def logout(request: Request):
    request.session.clear()
