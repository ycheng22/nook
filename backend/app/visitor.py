"""Remembers a visitor with a random number in a cookie, without an account."""

import uuid
from typing import Annotated

from fastapi import Cookie, Depends, Response

from app.settings import settings

ONE_YEAR = 365 * 24 * 60 * 60


def known_visitor(nook_visitor: Annotated[str | None, Cookie()] = None):
    try:
        return uuid.UUID(nook_visitor)
    except (TypeError, ValueError):
        return None


# Reading a page needs no cookie. None means we have not met this visitor yet.
KnownVisitor = Annotated[uuid.UUID | None, Depends(known_visitor)]


def visitor(response: Response, known: KnownVisitor) -> uuid.UUID:
    if known:
        return known
    new = uuid.uuid4()
    response.set_cookie(
        "nook_visitor",
        str(new),
        max_age=ONE_YEAR,
        httponly=True,
        samesite="lax",
        secure=settings.vercel_env != "local",
    )
    return new


# Liking or commenting needs one, so this hands out a cookie when there is none.
Visitor = Annotated[uuid.UUID, Depends(visitor)]
