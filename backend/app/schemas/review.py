from pydantic import BaseModel, Field
from typing import Optional, Any


class ReviewRequest(BaseModel):
    user_persona: str = Field(..., description="Full history or summary of the user")
    item_name: str = Field(..., description="Name of the item being reviewed")
    item_category: str = Field(..., description="Category of the item")
    item_description: str = Field(..., description="Description of the item")
    price: Optional[Any] = Field(None, description="Price of the item")
    metadata: Optional[dict] = Field(None, description="Additional metadata")


class ReviewResponse(BaseModel):
    rating: float = Field(..., ge=1.0, le=5.0, description="Rating from 1 to 5")
    review_text: str = Field(..., description="Full natural review text")
    reasoning: str = Field(..., description="Internal Chain-of-Thought reasoning")
