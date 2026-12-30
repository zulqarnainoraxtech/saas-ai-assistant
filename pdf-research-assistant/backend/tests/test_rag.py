from src.embeddings import get_embeddings
from src.vector_store import load_vector_store
from src.rag_chain import create_rag_chain

# Step 1: Initialize embeddings
embeddings = get_embeddings()

# Step 2: Load FAISS database
vector_store = load_vector_store(embeddings)

# Step 3: Create RAG chain
rag_chain = create_rag_chain(vector_store)

# Step 4: Ask questions
while True:

    question = input("\nAsk something about your PDF (or type 'exit'): ")

    if question.lower() == "exit":
        break

    # Generate answer
    response = rag_chain.invoke(question)

    print("\nAI Answer:")
    print(response)
