from langchain_core.messages import SystemMessage, HumanMessage
from langchain_core.language_models.chat_models import BaseChatModel
from app.core.config import settings
from app.core.logging import get_logger

logger = get_logger(__name__)


def get_llm() -> BaseChatModel:
    """Factory: returns the configured LLM client."""
    provider = settings.LLM_PROVIDER.lower()
    logger.info(f"Loading LLM provider: {provider}")

    if provider == "groq":
        from langchain_groq import ChatGroq
        return ChatGroq(
            api_key=settings.GROQ_API_KEY,
            model=settings.GROQ_MODEL,
            temperature=0.8,
        )

    if provider == "openai":
        from langchain_openai import ChatOpenAI
        return ChatOpenAI(
            api_key=settings.OPENAI_API_KEY,
            model=settings.OPENAI_MODEL,
            temperature=0.8,
        )

    if provider == "ollama":
        from langchain_ollama import ChatOllama
        return ChatOllama(
            base_url=settings.OLLAMA_BASE_URL,
            model=settings.OLLAMA_MODEL,
            temperature=0.8,
        )

    raise ValueError(f"Unsupported LLM_PROVIDER: {provider}")


def build_messages(system: str, human: str) -> list:
    return [SystemMessage(content=system), HumanMessage(content=human)]
