
from fastapi import FastAPI

app = FastAPI(
    title="AI PDF Research Assistant",
    description="An AI-powered PDF question-answering API",
    version="1.0.0"
    
)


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
