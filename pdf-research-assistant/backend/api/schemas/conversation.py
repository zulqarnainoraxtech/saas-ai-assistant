from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class ConversationCreate(BaseModel):
    chatbot_id: UUID
    visitor_id: str | None = None


class ConversationResponse(BaseModel):
    id: UUID
    chatbot_id: UUID
    visitor_id: str | None = None
    created_at: datetime
    updated_at: datetime
