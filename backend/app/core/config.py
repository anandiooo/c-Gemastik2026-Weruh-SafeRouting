from functools import lru_cache
from pathlib import Path
from typing import Annotated

from pydantic import field_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="WERUH_", extra="ignore")

    environment: str = "development"
    database_url: str = "sqlite:///./.data/weruh.db"
    jwt_secret: str = "development-only-change-this-secret"
    access_token_minutes: int = 30
    refresh_token_days: int = 14
    cors_origins: Annotated[list[str], NoDecode] = ["http://localhost:8081", "http://localhost:19006"]
    storage_root: Path = Path(".data/evidence")
    public_base_url: str = "http://localhost:8000"
    max_image_bytes: int = 10 * 1024 * 1024
    max_video_bytes: int = 25 * 1024 * 1024
    routing_provider: str = "deterministic"
    osrm_base_url: str = "https://router.project-osrm.org"
    routing_timeout_seconds: float = 8
    auto_create_schema: bool = False
    rate_limit_per_minute: int = 120
    seed_on_start: bool = False

    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_origins(cls, value: object) -> object:
        if isinstance(value, str):
            return [item.strip() for item in value.split(",") if item.strip()]
        return value

    @property
    def is_test(self) -> bool:
        return self.environment == "test"


@lru_cache
def get_settings() -> Settings:
    return Settings()
