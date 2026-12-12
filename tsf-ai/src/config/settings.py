"""TSF AI Service Settings — Pydantic Settings Management.

All configuration is loaded from environment variables or .env file.
"""

from functools import lru_cache
from typing import Annotated, List

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings with validation."""

    # Server
    PORT: int = 8000
    HOST: str = "127.0.0.1"

    # Backend API
    BACKEND_URL: str = "http://localhost:3001"

    # Security
    JWT_SECRET: str = "change-me-in-production"

    # AI Model
    AI_MODEL: str = "nvidia/nemotron-3-ultra-550b-a55b:free"
    AI_API_BASE: str = "https://openrouter.ai/api/v1"
    OPENROUTER_API_KEY: str = ""

    # Environment
    ENV: str = "development"
    LOG_LEVEL: str = "INFO"

    # Rate limiting
    CHAT_RATE_LIMIT_PER_MIN: int = 30
    CHAT_RATE_LIMIT_PER_DAY: int = 500

    # CORS - comma-separated in .env
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:3001",
        "https://tarannumsaeedfoundation.org",
    ]

    @field_validator("ALLOWED_ORIGINS", mode="before")
    @classmethod
    def parse_allowed_origins(cls, value: object) -> object:
        if isinstance(value, str):
            return [origin.strip() for origin in value.split(",") if origin.strip()]
        return value

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )

    @property
    def is_production(self) -> bool:
        return self.ENV == "production"

    @property
    def is_development(self) -> bool:
        return self.ENV == "development"


# Singleton instance
settings = Settings()


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Cached settings accessor for dependency injection."""
    return settings