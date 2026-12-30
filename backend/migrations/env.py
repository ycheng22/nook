from alembic import context
from sqlmodel import SQLModel

import app.models  # noqa: F401  Loads the tables, so Alembic can compare them
from app.db import engine

with engine.connect() as connection:
    print(f"Database: {engine.url.host}")
    context.configure(connection=connection, target_metadata=SQLModel.metadata)
    with context.begin_transaction():
        context.run_migrations()
