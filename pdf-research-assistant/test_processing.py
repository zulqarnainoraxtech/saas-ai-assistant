
from src.document_loader import load_pdf
from src.text_splitter import split_documents


pdf_path = "data/uploads/football.pdf"

# Load PDF
documents = load_pdf(pdf_path)

print("Total pages:", len(documents))

# Split documents
chunks = split_documents(documents)

print("Total chunks:", len(chunks))

# Inspect first chunk
print("\nFirst chunk:")
print(chunks[0].page_content)

print("\nMetadata:")
print(chunks[0].metadata)
