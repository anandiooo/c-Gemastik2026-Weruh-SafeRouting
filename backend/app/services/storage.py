from __future__ import annotations

import hashlib
import secrets
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path

from fastapi import UploadFile

from app.core.config import get_settings
from app.core.errors import app_error


ALLOWED_MEDIA = {
    "image/jpeg": ("image", ".jpg"),
    "image/png": ("image", ".png"),
    "image/webp": ("image", ".webp"),
    "video/mp4": ("video", ".mp4"),
    "video/quicktime": ("video", ".mov"),
}


@dataclass(frozen=True)
class StoredObject:
    object_key: str
    media_type: str
    mime_type: str
    size_bytes: int
    sha256: str


class FileSystemStorageProvider:
    """Private local storage adapter. Files are only served through authorized API routes."""

    def __init__(self, root: Path | None = None):
        self.root = (root or get_settings().storage_root).resolve()
        self.root.mkdir(parents=True, exist_ok=True)

    async def save(self, upload: UploadFile) -> StoredObject:
        mime = (upload.content_type or "").lower()
        if mime not in ALLOWED_MEDIA:
            raise app_error("VALIDATION_ERROR", message="Format bukti harus JPG, PNG, WebP, MP4, atau MOV.")
        media_type, suffix = ALLOWED_MEDIA[mime]
        limit = get_settings().max_image_bytes if media_type == "image" else get_settings().max_video_bytes
        content = await upload.read(limit + 1)
        if len(content) > limit:
            raise app_error("VALIDATION_ERROR", message=f"Ukuran bukti {media_type} melebihi batas yang diizinkan.")
        if not content:
            raise app_error("VALIDATION_ERROR", message="Berkas bukti kosong.")
        now = datetime.now(timezone.utc)
        object_key = f"{now:%Y/%m}/{secrets.token_urlsafe(24)}{suffix}"
        target = (self.root / object_key).resolve()
        if self.root not in target.parents:
            raise app_error("UPLOAD_FAILED", status_code=500)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(content)
        return StoredObject(object_key, media_type, mime, len(content), hashlib.sha256(content).hexdigest())

    def path_for(self, object_key: str) -> Path:
        target = (self.root / object_key).resolve()
        if self.root not in target.parents or not target.is_file():
            raise app_error("NOT_FOUND", status_code=404)
        return target

    def delete(self, object_key: str) -> None:
        target = (self.root / object_key).resolve()
        if self.root in target.parents and target.is_file():
            target.unlink()


storage_provider = FileSystemStorageProvider()
