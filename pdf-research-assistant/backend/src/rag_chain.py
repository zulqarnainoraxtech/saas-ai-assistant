from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser


def format_documents(documents):
    return "\n\n".join(
        document.page_content
        for document in documents
    )


def create_rag_chain(retriever):

    llm = ChatGroq(
        model="openai/gpt-oss-120b",
        temperature=0
    )

    prompt = ChatPromptTemplate.from_template("""
    Answer the question using only the provided context.

    If the answer is not available in the context,
    say that you cannot find the answer in the uploaded PDF.

    Context:
    {context}

    Question:
    {question}

    Answer:
    """)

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