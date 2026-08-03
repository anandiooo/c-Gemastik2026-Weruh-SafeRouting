from __future__ import annotations

import base64
import hashlib
import hmac
import os
import secrets
from datetime import datetime, timedelta, timezone
from typing import Any

import jwt

from app.core.config import get_settings
from app.core.errors import app_error


def hash_password(password: str) -> str:
    salt = os.urandom(16)
    derived = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=64)
    return "scrypt$16384$" + base64.urlsafe_b64encode(salt).decode() + "$" + base64.urlsafe_b64encode(derived).decode()


def verify_password(password: str, encoded: str) -> bool:
    try:
        algorithm, work_factor, salt_b64, expected_b64 = encoded.split("$", 3)
        if algorithm != "scrypt":
            return False
        salt = base64.urlsafe_b64decode(salt_b64)
        expected = base64.urlsafe_b64decode(expected_b64)
        actual = hashlib.scrypt(password.encode(), salt=salt, n=int(work_factor), r=8, p=1, dklen=len(expected))
        return hmac.compare_digest(actual, expected)
    except (ValueError, TypeError):
        return False


def create_token(subject: str, token_type: str, expires_delta: timedelta, **claims: Any) -> tuple[str, datetime]:
    settings = get_settings()
    now = datetime.now(timezone.utc)
    expires_at = now + expires_delta
    payload = {"sub": subject, "type": token_type, "iat": now, "exp": expires_at, "jti": secrets.token_urlsafe(16), **claims}
    return jwt.encode(payload, settings.jwt_secret, algorithm="HS256"), expires_at


def decode_token(token: str, expected_type: str) -> dict[str, Any]:
    try:
        payload = jwt.decode(token, get_settings().jwt_secret, algorithms=["HS256"])
    except jwt.PyJWTError as exc:
        raise app_error("UNAUTHORIZED", status_code=401) from exc
    if payload.get("type") != expected_type or not payload.get("sub"):
        raise app_error("UNAUTHORIZED", status_code=401)
    return payload


def token_digest(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()

