
from src.embeddings import get_embeddings
from src.vector_store import load_vector_store
from src.retriever import create_retriever

# Initialize embeddings
embeddings = get_embeddings()

# Load existing FAISS database
vector_store = load_vector_store(embeddings)

# Create retriever
retriever = create_retriever(vector_store)

# Ask a question
question = "What is this football paper about?"

# Retrieve relevant documents
results = retriever.invoke(question)

print("Retrieved Documents:", len(results))

for index, document in enumerate(results, start=1):
    print(f"\n--- Document {index} ---")
    print("Page:", document.metadata.get("page"))
    print("Content:", document.page_content)
