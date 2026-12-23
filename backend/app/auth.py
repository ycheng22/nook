from authlib.integrations.starlette_client import OAuth, OAuthError
from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import RedirectResponse

from app.settings import settings

router = APIRouter(prefix="/api")
oauth = OAuth()
oauth.register(
    "github",
    client_id=settings.github_client_id,
    client_secret=settings.github_client_secret,
    authorize_url="https://github.com/login/oauth/authorize",
    access_token_url="https://github.com/login/oauth/access_token",
    api_base_url="https://api.github.com/",
)


def is_owner(user: dict | None) -> bool:
    return bool(
        user and settings.owner_github_id and user["id"] == settings.owner_github_id
    )


@router.get("/me")
def me(request: Request):
    user = request.session.get("user")
    return {"user": user["name"] if user else None, "is_owner": is_owner(user)}


@router.get("/auth/login")
async def login(request: Request):
    if not settings.github_client_id:
        raise HTTPException(503, "GitHub sign-in is not set up")
    # The browser only knows the frontend address, so GitHub must send people back there
    return await oauth.github.authorize_redirect(
        request, f"{settings.site_url}/api/auth/callback"
    )


@router.get("/auth/callback")
async def callback(request: Request):
    try:
        token = await oauth.github.authorize_access_token(request)
    except OAuthError:
        return RedirectResponse(f"{settings.site_url}/?signin=failed")
    response = await oauth.github.get("user", token=token)
    response.raise_for_status()
    profile = response.json()
    request.session["user"] = {"id": str(profile["id"]), "name": profile["login"]}
    return RedirectResponse(settings.site_url)


@router.post("/auth/logout", status_code=204)
def logout(request: Request):
    request.session.clear()
