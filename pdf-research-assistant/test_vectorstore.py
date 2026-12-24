from src.document_loader import load_pdf
from src.text_splitter import split_documents
from src.embeddings import get_embeddings
from src.vector_store import (
    create_vector_store,
    save_vector_store,
    load_vector_store
)

# Step 1: Load PDF
documents = load_pdf("data/uploads/football.pdf")

# Step 2: Split PDF
chunks = split_documents(documents)

# Step 3: Initialize embeddings
embeddings = get_embeddings()

# Step 4: Create FAISS vector store
vector_store = create_vector_store(chunks, embeddings)

print("FAISS vector store created successfully!")

# Step 5: Save vector store
save_vector_store(vector_store)

print("FAISS vector store saved successfully!")

# Step 6: Load saved vector store
loaded_vector_store = load_vector_store(embeddings)

print("FAISS vector store loaded successfully!")

# Step 7: Perform similarity search
results = loaded_vector_store.similarity_search(
    "What is this football paper about?",
    k=2
)

print("\nRetrieved Results:")

for result in results:
    print("\nPage:", result.metadata.get("page"))
    print(result.page_content)
