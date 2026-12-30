import uuid
from pathlib import Path

from src.document_loader import load_pdf
from src.text_splitter import split_documents
from src.embeddings import get_embeddings
from src.vector_store import create_vector_store, save_vector_store


UPLOAD_DIR = Path("data/uploads")
VECTORSTORE_DIR = Path("vectorstore")

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
VECTORSTORE_DIR.mkdir(parents=True, exist_ok=True)


def process_document(
    file_path: Path,
    document_id: str | None = None,
    original_filename: str | None = None
):

    # Reuse caller-provided ID so PDF and vector store share the same ID
    document_id = document_id or str(uuid.uuid4())

    # Load PDF
    documents = load_pdf(str(file_path))

    if not documents:
        raise ValueError("PDF contains no readable pages")

    # Split documents
    chunks = split_documents(documents)

    if not chunks:
        raise ValueError("No readable text found in PDF")

    # Initialize embeddings
    embeddings = get_embeddings()

    # Create FAISS vector store
    vector_store = create_vector_store(chunks, embeddings)
    
    # Save FAISS index separately for this document
    vector_path = VECTORSTORE_DIR / document_id

    save_vector_store(vector_store, str(vector_path))

    return {
        "document_id": document_id,
        "filename": original_filename or file_path.name,
        "total_pages": len(documents),
        "total_chunks": len(chunks),
        "vector_path": str(vector_path)
    }
