# AI PDF Research Assistant

A monorepo-style full-stack application for uploading PDF research documents and asking grounded questions using Retrieval-Augmented Generation (RAG).

## Project Structure

```text
pdf-research-assistant/
├── frontend/          # Next.js 16 (App Router, TypeScript, Tailwind CSS, shadcn/ui)
├── backend/           # Python + FastAPI + LangChain + FAISS
│   ├── api/           # FastAPI app, routes, and services
│   ├── src/           # Core RAG pipeline (loader, splitter, embeddings, FAISS, chain)
│   ├── data/          # Uploaded PDFs (gitignored)
│   ├── vectorstore/   # Local FAISS indexes (gitignored)
│   ├── tests/         # Processing, vector store, retriever, and RAG test scripts
│   ├── .env           # API keys (gitignored)
│   └── requirements.txt
├── .gitignore
└── README.md
```

## Backend Setup (`backend/`)

Requires **Python 3.12** (recommended for `faiss-cpu` Windows wheels).

```bash
cd backend
python -m venv venv
source venv/Scripts/activate          # Git Bash (Windows)
# .\venv\Scripts\Activate.ps1         # PowerShell (Windows)
pip install -r requirements.txt
```

Start the FastAPI server from `backend/`:

```bash
python -m uvicorn api.main:app --reload
```

API docs will be available at `http://127.0.0.1:8000/docs`.

### Running Backend Test Scripts

Run from inside `backend/` using module syntax (`-m`) so `src.*` imports resolve cleanly:

```bash
python -m tests.test_processing
python -m tests.test_vectorstore
python -m tests.test_retriever
python -m tests.test_rag
```

## Frontend Setup (`frontend/`)

```bash
cd frontend
npm install
npm run dev
```

Create `frontend/.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```
