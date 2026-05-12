from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router
from app.core.logging import get_logger

logger = get_logger(__name__)

app = FastAPI(
    title="BCT Hack Task A — Nigerian User Review Generator",
    description="LLM-powered Nigerian user simulator that generates authentic product reviews.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Tighten in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")


@app.get("/health")
async def health():
    return {"status": "ok", "service": "bct-hack-task-a-backend"}


@app.on_event("startup")
async def startup():
    logger.info("Backend started. Ready to generate Naija reviews 🇳🇬")
