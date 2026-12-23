import base64
from typing import Annotated

from fastapi import Depends, FastAPI, Request, Response
from sqlmodel import Session, text
from starlette.middleware.sessions import SessionMiddleware

from app import auth
from app.db import get_session
from app.settings import settings

app = FastAPI(title="Nook API")
app.add_middleware(
    SessionMiddleware,
    secret_key=settings.session_secret,
    session_cookie="nook_session",
    max_age=7 * 24 * 60 * 60,
    same_site="lax",
    https_only=settings.site_url.startswith("https://"),
)
app.include_router(auth.router)


@app.middleware("http")
async def no_store_by_default(request: Request, call_next):
    response = await call_next(request)
    response.headers.setdefault("Cache-Control", "private, no-store")
    return response


@app.get("/api/health")
def health(session: Annotated[Session, Depends(get_session)]):
    session.exec(text("select 1"))
    return {"status": "ok", "environment": settings.vercel_env}


# Trial only: a cookie that must survive the trip through the frontend, and a cached image
@app.put("/api/trial/visit")
def visit(request: Request):
    request.session["visits"] = request.session.get("visits", 0) + 1
    return {"visits": request.session["visits"]}


DOT = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
)


@app.get("/api/trial/image")
def image():
    return Response(
        DOT,
        media_type="image/png",
        headers={"Cache-Control": "public, max-age=31536000, immutable"},
    )
