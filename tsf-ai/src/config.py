from functools import lru_cache
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PORT: int = 8000
    BACKEND_URL: str = "http://localhost:3001"
    OPENAI_API_KEY: str = ""
    OPENAI_MODEL: str = "gpt-4o-mini"
    ENV: str = "development"
    LOG_LEVEL: str = "INFO"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = True


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
