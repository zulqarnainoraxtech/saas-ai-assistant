import os
from collections.abc import Generator
from contextlib import contextmanager
from pathlib import Path
from typing import Any

import psycopg
from dotenv import load_dotenv
from psycopg.rows import dict_row

# Load environment variables from backend/.env
BACKEND_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BACKEND_DIR / ".env")


def get_database_url() -> str:
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        raise RuntimeError(
            "DATABASE_URL is not set. Configure it in backend/.env before connecting to PostgreSQL."
        )
    return database_url


@contextmanager
def get_connection() -> Generator[psycopg.Connection[dict[str, Any]], None, None]:
    """Context manager returning a Psycopg 3 connection with dict rows."""
    conn = psycopg.connect(get_database_url(), row_factory=dict_row)
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def get_db() -> Generator[psycopg.Connection[dict[str, Any]], None, None]:
    """FastAPI dependency yielding a Psycopg 3 database connection."""
    with get_connection() as conn:
        yield conn
