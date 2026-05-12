from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from app.schemas.review import ReviewRequest, ReviewResponse
from app.agents.review_agent import ReviewAgent
from app.core.logging import get_logger
import json

router = APIRouter()
logger = get_logger(__name__)


@router.post("/generate-review", response_model=ReviewResponse)
async def generate_review(request: ReviewRequest):
    """Generate a Nigerian-contextualized product review for a given user persona."""
    try:
        agent = ReviewAgent()
        result = agent.generate_review(request)
        return result
    except ValueError as e:
        logger.error(f"Validation/parsing error: {e}")
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        logger.error(f"Unexpected error: {e}")
        raise HTTPException(status_code=500, detail="Internal server error. Check logs.")
