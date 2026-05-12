from pydantic_settings import BaseSettings
from typing import Literal


class Settings(BaseSettings):
    # LLM Provider: "groq" | "openai" | "ollama"
    LLM_PROVIDER: Literal["groq", "openai", "ollama"] = "groq"

    # API Keys
    GROQ_API_KEY: str = ""
    OPENAI_API_KEY: str = ""

    # Model names per provider
    GROQ_MODEL: str = "llama3-70b-8192"
    OPENAI_MODEL: str = "gpt-4o"
    OLLAMA_MODEL: str = "llama3"
    OLLAMA_BASE_URL: str = "http://localhost:11434"

    # App
    APP_ENV: str = "development"
    LOG_LEVEL: str = "INFO"

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
