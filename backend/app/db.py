from typing import Annotated

from fastapi import Depends
from sqlmodel import Session, create_engine

from app.settings import settings

# Neon gives postgresql://, and SQLAlchemy needs the driver name in it
url = settings.database_url.replace("postgresql://", "postgresql+psycopg://", 1)
# The pooled Neon address does not support prepared statements across connections
engine = create_engine(
    url,
    pool_size=2,
    max_overflow=3,
    pool_pre_ping=True,
    connect_args={"prepare_threshold": None},
)


def get_session():
    with Session(engine) as session:
        yield session


Database = Annotated[Session, Depends(get_session)]
