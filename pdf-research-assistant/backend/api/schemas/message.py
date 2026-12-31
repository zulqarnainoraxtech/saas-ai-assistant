from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, Field

MessageRole = Literal["user", "assistant"]


class MessageCreate(BaseModel):
    conversation_id: UUID
    role: MessageRole
    content: str = Field(..., min_length=1)


class MessageResponse(BaseModel):
    id: UUID
    conversation_id: UUID
    role: MessageRole
    content: str
    created_at: datetime
