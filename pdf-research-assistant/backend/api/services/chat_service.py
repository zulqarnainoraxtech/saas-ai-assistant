from pathlib import Path

from src.embeddings import get_embeddings
from src.vector_store import load_vector_store
from src.retriever import create_retriever
from src.rag_chain import create_rag_chain

VECTORSTORE_DIR = Path("vectorstore")


def chat_with_document(document_id: str, question: str):

    vector_path = VECTORSTORE_DIR / document_id

    # Check whether the document's vector store exists
    if not vector_path.exists():
        raise FileNotFoundError("Document not found")

    # Load embeddings
    embeddings = get_embeddings()

    # Load the saved FAISS vector store
    vector_store = load_vector_store(
        embeddings,
        str(vector_path)
    )

    # Create retriever from the vector store
    retriever = create_retriever(vector_store)

    # Create RAG chain
    rag_chain = create_rag_chain(retriever)

    # Generate answer
    answer = rag_chain.invoke(question)

    return answer