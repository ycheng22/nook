from fastapi import FastAPI

from app import projects

app = FastAPI(title="Nook API")
app.include_router(projects.router)
