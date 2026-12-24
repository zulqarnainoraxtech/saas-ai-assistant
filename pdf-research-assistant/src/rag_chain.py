from langchain_groq import ChatGroq
from dotenv import load_dotenv
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough
load_dotenv()
from src.retriever import create_retriever


def format_documents(documents):
    return "\n\n".join(
        f"Page: {doc.metadata.get('page', 'Unknown')}\n"
        f"Content: {doc.page_content}"
        for doc in documents
    )


def create_rag_chain(vector_store):

    # Initialize retriever
    retriever = create_retriever(vector_store)

    # Initialize LLM
    llm = ChatGroq(
        model="openai/gpt-oss-120b",
        temperature=0
    )

    # Create prompt
    prompt = ChatPromptTemplate.from_template("""
    You are an AI research assistant.

    Answer the user's question using ONLY the provided context.

    If the answer is not available in the context,
    clearly say that you cannot find the answer in the uploaded PDF.

    Always provide clear and well-structured answers.

    Context:
    {context}

    Question:
    {question}

    Answer:
    """)

    # Build RAG chain
    rag_chain = (
        {
            "context": retriever | format_documents,
            "question": RunnablePassthrough()
        }
        | prompt
        | llm
        | StrOutputParser()
    )

    return rag_chain
