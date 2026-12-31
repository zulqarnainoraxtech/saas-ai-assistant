from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class WebsiteCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    domain: str = Field(..., min_length=1, max_length=255)


class WebsiteUpdate(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    domain: str = Field(..., min_length=1, max_length=255)


class WebsiteResponse(BaseModel):
    id: UUID
    user_id: UUID
    name: str
    domain: str
    created_at: datetime
    updated_at: datetime
