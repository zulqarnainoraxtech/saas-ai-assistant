from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, Field

ChatbotStatus = Literal["active", "draft"]


class ChatbotCreate(BaseModel):
    website_id: UUID
    name: str = Field(..., min_length=1, max_length=150)
    welcome_message: str = Field(
        default="Hi! Ask me anything about our documents.",
        max_length=500,
    )
    input_placeholder: str = Field(
        default="Type your question...",
        max_length=255,
    )
    primary_color: str = Field(default="#18181b", pattern=r"^#[0-9a-fA-F]{6}$")
    status: ChatbotStatus = "draft"


class ChatbotUpdate(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    welcome_message: str = Field(..., min_length=1, max_length=500)
    input_placeholder: str = Field(..., min_length=1, max_length=255)
    primary_color: str = Field(..., pattern=r"^#[0-9a-fA-F]{6}$")
    status: ChatbotStatus


class ChatbotResponse(BaseModel):
    id: UUID
    website_id: UUID
    name: str
    welcome_message: str
    input_placeholder: str
    primary_color: str
    status: ChatbotStatus
    created_at: datetime
    updated_at: datetime
