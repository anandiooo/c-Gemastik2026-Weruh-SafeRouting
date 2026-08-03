from __future__ import annotations

from datetime import datetime, timezone
from typing import Annotated

from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.errors import app_error
from app.core.security import decode_token
from app.db.session import get_db
from app.models.entities import User


bearer = HTTPBearer(auto_error=False)
DbSession = Annotated[Session, Depends(get_db)]


def current_user(
    db: DbSession,
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
) -> User:
    if credentials is None:
        raise app_error("UNAUTHORIZED", status_code=401)
    payload = decode_token(credentials.credentials, "access")
    user = db.get(User, payload["sub"])
    if not user or not user.is_active or user.deleted_at:
        raise app_error("UNAUTHORIZED", status_code=401)
    return user


CurrentUser = Annotated[User, Depends(current_user)]


def require_roles(*roles: str):
    def dependency(user: CurrentUser) -> User:
        if user.role not in roles:
            raise app_error("FORBIDDEN", status_code=403)
        return user

    return dependency


def aware(value: datetime) -> datetime:
    return value if value.tzinfo else value.replace(tzinfo=timezone.utc)
