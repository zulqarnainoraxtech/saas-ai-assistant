"""Database connectivity and schema verification script using Psycopg 3."""

import uuid

import psycopg
from psycopg.rows import dict_row

from api.database.connection import get_database_url
from api.database.queries import (
    create_chatbot,
    create_conversation,
    create_document,
    create_message,
    create_user,
    create_website,
    list_messages_by_conversation,
)

EXPECTED_TABLES = {
    "users",
    "websites",
    "chatbots",
    "documents",
    "conversations",
    "messages",
}


def test_database() -> None:
    database_url = get_database_url()

    print("1. Testing PostgreSQL connectivity via Psycopg 3...")
    conn = psycopg.connect(database_url, row_factory=dict_row)
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT 1 AS ok")
            row = cur.fetchone()
            assert row is not None and row["ok"] == 1
        print("   OK - Connected to PostgreSQL.")

        print("2. Checking required tables...")
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT table_name
                FROM information_schema.tables
                WHERE table_schema = 'public'
                """
            )
            existing_tables = {r["table_name"] for r in cur.fetchall()}

        missing = EXPECTED_TABLES - existing_tables
        if missing:
            raise RuntimeError(
                f"Missing tables: {sorted(missing)}. "
                "Run migrations/001_initial_schema.sql against your database first."
            )
        print(f"   OK - All 6 tables exist: {sorted(EXPECTED_TABLES)}")

        print("3. Verifying parameterized raw SQL CRUD (rolled back)...")
        user = create_user(
            conn,
            name="Health Check User",
            email=f"healthcheck-{uuid.uuid4().hex}@example.com",
            password_hash="not-a-real-hash",
        )
        website = create_website(
            conn,
            user_id=user["id"],
            name="Health Check Site",
            domain="health.example.com",
        )
        chatbot = create_chatbot(
            conn,
            website_id=website["id"],
            name="Health Check Bot",
            status="active",
        )
        create_document(
            conn,
            chatbot_id=chatbot["id"],
            filename="sample.pdf",
            file_path="data/uploads/sample.pdf",
            vector_path="vectorstore/sample",
            total_pages=5,
            total_chunks=12,
            status="indexed",
        )
        conversation = create_conversation(
            conn,
            chatbot_id=chatbot["id"],
            visitor_id="visitor-healthcheck",
        )
        create_message(
            conn,
            conversation_id=conversation["id"],
            role="user",
            content="Hi there",
        )
        create_message(
            conn,
            conversation_id=conversation["id"],
            role="assistant",
            content="Hello!",
        )

        messages = list_messages_by_conversation(conn, conversation["id"])
        assert len(messages) == 2

        # Roll back so no dummy data is persisted
        conn.rollback()
        print("   OK - Raw SQL CRUD verified and transaction rolled back.")
    finally:
        conn.close()


if __name__ == "__main__":
    test_database()
