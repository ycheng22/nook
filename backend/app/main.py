from fastapi import FastAPI, Request
from sqlmodel import text

from app import projects
from app.db import Database
from app.settings import settings

app = FastAPI(title="Nook API")
app.include_router(projects.router)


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
