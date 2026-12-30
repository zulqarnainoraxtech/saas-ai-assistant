
from fastapi import FastAPI
app = FastAPI(
    title="AI PDF Research Assistant",
    description="An AI-powered PDF question-answering API",
    version="1.0.0"
)
from api.routes.documents import router as documents_router
from api.routes.chat import router as chat_router
app.include_router(documents_router)
app.include_router(chat_router)

@app.get("/")
def root():
    return {
        "message": "AI PDF Research Assistant API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.get("/football")
def football():
    return {
        "message": "football is one of the best game in the world"
    }
