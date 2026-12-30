from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from api.services.chat_service import chat_with_document

router = APIRouter(
    prefix="/api/chat",
    tags=["Chat"]
)


class ChatRequest(BaseModel):
    document_id: str
    question: str


@router.post("/")
def chat(request: ChatRequest):

    if not request.question.strip():
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty"
        )

    try:
        answer = chat_with_document(
            request.document_id,
            request.question
        )

        return {
            "success": True,
            "question": request.question,
            "answer": answer
        }

    except FileNotFoundError:
        raise HTTPException(
            status_code=404,
            detail="Document not found"
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Chat failed: {str(error)}"
        )