from langchain_community.vectorstores import FAISS

def create_vector_store(chunks, embeddings):
    vector_store = FAISS.from_documents(
        documents=chunks,
        embedding=embeddings
    )
    return vector_store

def save_vector_store(vector_store, path="vectorstore/faiss_index"):
    vector_store.save_local(path)

def load_vector_store(embeddings, path="vectorstore/faiss_index"):
    vector_store = FAISS.load_local(
        path,
        embeddings,
        allow_dangerous_deserialization=True
    )
    return vector_store
