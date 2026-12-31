from fastapi import FastAPI, Request
from sqlmodel import text
from starlette.middleware.sessions import SessionMiddleware

from app import ask, auth, comments, projects
from app.db import Database
from app.settings import settings

app = FastAPI(title="Nook API")
# Keeps who is signed in, for a week, in a cookie that can be read but not changed
app.add_middleware(
    SessionMiddleware,
    secret_key=settings.session_secret,
    session_cookie="nook_session",
    max_age=7 * 24 * 60 * 60,
    same_site="lax",
    https_only=settings.site_url.startswith("https://"),
)
app.include_router(auth.router)
app.include_router(projects.router)
app.include_router(comments.router)
app.include_router(ask.router)


# Answers can depend on who asks, so nothing is cached unless a route says so
@app.middleware("http")
async def no_store_by_default(request: Request, call_next):
    response = await call_next(request)
    response.headers.setdefault("Cache-Control", "private, no-store")
    return response


@app.get("/api/health")
def health(db: Database):
    db.exec(text("select 1"))
    return {"status": "ok", "environment": settings.vercel_env}
