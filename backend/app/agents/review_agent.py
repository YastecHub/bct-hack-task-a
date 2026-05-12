import json
from app.schemas.review import ReviewRequest, ReviewResponse
from app.prompts.review_prompt import SYSTEM_PROMPT, FEW_SHOT_EXAMPLES, USER_PROMPT_TEMPLATE
from app.utils.llm_factory import get_llm, build_messages
from app.core.logging import get_logger

logger = get_logger(__name__)


class ReviewAgent:
    def __init__(self):
        self.llm = get_llm()

    def generate_review(self, request: ReviewRequest) -> ReviewResponse:
        """Generate a Nigerian-contextualized review using LLM."""
        logger.info(f"Generating review for item: {request.item_name}")

        # Build full system prompt with few-shot examples
        full_system = f"{SYSTEM_PROMPT}\n\n{FEW_SHOT_EXAMPLES}"

        # Build user prompt
        user_prompt = USER_PROMPT_TEMPLATE.format(
            user_persona=request.user_persona,
            item_name=request.item_name,
            item_category=request.item_category,
            item_description=request.item_description,
            price=request.price or "Not specified",
            metadata=request.metadata or "None",
        )

        messages = build_messages(full_system, user_prompt)

        # Invoke LLM
        response = self.llm.invoke(messages)
        raw_content = response.content

        logger.info(f"Raw LLM response: {raw_content[:200]}...")

        # Parse JSON from response
        try:
            # Try to extract JSON if wrapped in markdown
            if "```json" in raw_content:
                raw_content = raw_content.split("```json")[1].split("```")[0].strip()
            elif "```" in raw_content:
                raw_content = raw_content.split("```")[1].split("```")[0].strip()

            parsed = json.loads(raw_content)
            return ReviewResponse(
                rating=float(parsed["rating"]),
                review_text=parsed["review_text"],
                reasoning=parsed["reasoning"],
            )
        except Exception as e:
            logger.error(f"Failed to parse LLM response: {e}")
            raise ValueError(f"Invalid LLM response format: {str(e)}")
