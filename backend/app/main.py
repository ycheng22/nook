from fastapi import FastAPI

from app import ask, projects

app = FastAPI(title="Nook API")
app.include_router(projects.router)
app.include_router(ask.router)
