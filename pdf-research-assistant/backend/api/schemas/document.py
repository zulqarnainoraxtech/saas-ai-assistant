from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel

DocumentStatus = Literal["pending", "processing", "indexed", "failed"]


class DocumentResponse(BaseModel):
    id: UUID
    chatbot_id: UUID
    filename: str
    file_path: str
    vector_path: str | None = None
    total_pages: int | None = None
    total_chunks: int | None = None
    status: DocumentStatus
    created_at: datetime
    updated_at: datetime
