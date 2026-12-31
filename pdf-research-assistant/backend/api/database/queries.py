"""Parameterized raw SQL CRUD queries for PostgreSQL using Psycopg 3."""

from __future__ import annotations

from typing import Any
from uuid import UUID

import psycopg

Row = dict[str, Any]
Conn = psycopg.Connection[Row]


# ---------------------------------------------------------------------------
# Users
# ---------------------------------------------------------------------------
def create_user(
    conn: Conn,
    *,
    name: str,
    email: str,
    password_hash: str,
) -> Row:
    with conn.cursor() as cur:
        cur.execute(
            """
            INSERT INTO users (name, email, password_hash)
            VALUES (%s, %s, %s)
            RETURNING id, name, email, created_at, updated_at
            """,
            (name, email, password_hash),
        )
        row = cur.fetchone()
        assert row is not None
        return row


def get_user_by_id(conn: Conn, user_id: UUID) -> Row | None:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, name, email, created_at, updated_at
            FROM users
            WHERE id = %s
            """,
            (user_id,),
        )
        return cur.fetchone()


def get_user_by_email(conn: Conn, email: str) -> Row | None:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, name, email, password_hash, created_at, updated_at
            FROM users
            WHERE email = %s
            """,
            (email,),
        )
        return cur.fetchone()


# ---------------------------------------------------------------------------
# Websites
# ---------------------------------------------------------------------------
def create_website(
    conn: Conn,
    *,
    user_id: UUID,
    name: str,
    domain: str,
) -> Row:
    with conn.cursor() as cur:
        cur.execute(
            """
            INSERT INTO websites (user_id, name, domain)
            VALUES (%s, %s, %s)
            RETURNING id, user_id, name, domain, created_at, updated_at
            """,
            (user_id, name, domain),
        )
        row = cur.fetchone()
        assert row is not None
        return row


def list_websites_by_user(conn: Conn, user_id: UUID) -> list[Row]:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, user_id, name, domain, created_at, updated_at
            FROM websites
            WHERE user_id = %s
            ORDER BY created_at DESC
            """,
            (user_id,),
        )
        return cur.fetchall()


def get_website_by_id(conn: Conn, website_id: UUID) -> Row | None:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, user_id, name, domain, created_at, updated_at
            FROM websites
            WHERE id = %s
            """,
            (website_id,),
        )
        return cur.fetchone()


def update_website(
    conn: Conn,
    website_id: UUID,
    *,
    name: str,
    domain: str,
) -> Row | None:
    with conn.cursor() as cur:
        cur.execute(
            """
            UPDATE websites
            SET name = %s,
                domain = %s,
                updated_at = NOW()
            WHERE id = %s
            RETURNING id, user_id, name, domain, created_at, updated_at
            """,
            (name, domain, website_id),
        )
        return cur.fetchone()


def delete_website(conn: Conn, website_id: UUID) -> bool:
    with conn.cursor() as cur:
        cur.execute("DELETE FROM websites WHERE id = %s", (website_id,))
        return cur.rowcount > 0


# ---------------------------------------------------------------------------
# Chatbots
# ---------------------------------------------------------------------------
def create_chatbot(
    conn: Conn,
    *,
    website_id: UUID,
    name: str,
    welcome_message: str = "Hi! Ask me anything about our documents.",
    input_placeholder: str = "Type your question...",
    primary_color: str = "#18181b",
    status: str = "draft",
) -> Row:
    with conn.cursor() as cur:
        cur.execute(
            """
            INSERT INTO chatbots (
                website_id, name, welcome_message, input_placeholder,
                primary_color, status
            )
            VALUES (%s, %s, %s, %s, %s, %s)
            RETURNING id, website_id, name, welcome_message, input_placeholder,
                      primary_color, status, created_at, updated_at
            """,
            (
                website_id,
                name,
                welcome_message,
                input_placeholder,
                primary_color,
                status,
            ),
        )
        row = cur.fetchone()
        assert row is not None
        return row


def list_chatbots_by_website(conn: Conn, website_id: UUID) -> list[Row]:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, website_id, name, welcome_message, input_placeholder,
                   primary_color, status, created_at, updated_at
            FROM chatbots
            WHERE website_id = %s
            ORDER BY created_at DESC
            """,
            (website_id,),
        )
        return cur.fetchall()


def get_chatbot_by_id(conn: Conn, chatbot_id: UUID) -> Row | None:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, website_id, name, welcome_message, input_placeholder,
                   primary_color, status, created_at, updated_at
            FROM chatbots
            WHERE id = %s
            """,
            (chatbot_id,),
        )
        return cur.fetchone()


def update_chatbot(
    conn: Conn,
    chatbot_id: UUID,
    *,
    name: str,
    welcome_message: str,
    input_placeholder: str,
    primary_color: str,
    status: str,
) -> Row | None:
    with conn.cursor() as cur:
        cur.execute(
            """
            UPDATE chatbots
            SET name = %s,
                welcome_message = %s,
                input_placeholder = %s,
                primary_color = %s,
                status = %s,
                updated_at = NOW()
            WHERE id = %s
            RETURNING id, website_id, name, welcome_message, input_placeholder,
                      primary_color, status, created_at, updated_at
            """,
            (
                name,
                welcome_message,
                input_placeholder,
                primary_color,
                status,
                chatbot_id,
            ),
        )
        return cur.fetchone()


def delete_chatbot(conn: Conn, chatbot_id: UUID) -> bool:
    with conn.cursor() as cur:
        cur.execute("DELETE FROM chatbots WHERE id = %s", (chatbot_id,))
        return cur.rowcount > 0


# ---------------------------------------------------------------------------
# Documents
# ---------------------------------------------------------------------------
def create_document(
    conn: Conn,
    *,
    chatbot_id: UUID,
    filename: str,
    file_path: str,
    vector_path: str | None = None,
    total_pages: int | None = None,
    total_chunks: int | None = None,
    status: str = "pending",
    document_id: UUID | None = None,
) -> Row:
    with conn.cursor() as cur:
        if document_id is not None:
            cur.execute(
                """
                INSERT INTO documents (
                    id, chatbot_id, filename, file_path, vector_path,
                    total_pages, total_chunks, status
                )
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id, chatbot_id, filename, file_path, vector_path,
                          total_pages, total_chunks, status, created_at, updated_at
                """,
                (
                    document_id,
                    chatbot_id,
                    filename,
                    file_path,
                    vector_path,
                    total_pages,
                    total_chunks,
                    status,
                ),
            )
        else:
            cur.execute(
                """
                INSERT INTO documents (
                    chatbot_id, filename, file_path, vector_path,
                    total_pages, total_chunks, status
                )
                VALUES (%s, %s, %s, %s, %s, %s, %s)
                RETURNING id, chatbot_id, filename, file_path, vector_path,
                          total_pages, total_chunks, status, created_at, updated_at
                """,
                (
                    chatbot_id,
                    filename,
                    file_path,
                    vector_path,
                    total_pages,
                    total_chunks,
                    status,
                ),
            )
        row = cur.fetchone()
        assert row is not None
        return row


def list_documents_by_chatbot(conn: Conn, chatbot_id: UUID) -> list[Row]:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, chatbot_id, filename, file_path, vector_path,
                   total_pages, total_chunks, status, created_at, updated_at
            FROM documents
            WHERE chatbot_id = %s
            ORDER BY created_at DESC
            """,
            (chatbot_id,),
        )
        return cur.fetchall()


def get_document_by_id(conn: Conn, document_id: UUID) -> Row | None:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, chatbot_id, filename, file_path, vector_path,
                   total_pages, total_chunks, status, created_at, updated_at
            FROM documents
            WHERE id = %s
            """,
            (document_id,),
        )
        return cur.fetchone()


def update_document_status(
    conn: Conn,
    document_id: UUID,
    *,
    status: str,
    vector_path: str | None = None,
    total_pages: int | None = None,
    total_chunks: int | None = None,
) -> Row | None:
    with conn.cursor() as cur:
        cur.execute(
            """
            UPDATE documents
            SET status = %s,
                vector_path = COALESCE(%s, vector_path),
                total_pages = COALESCE(%s, total_pages),
                total_chunks = COALESCE(%s, total_chunks),
                updated_at = NOW()
            WHERE id = %s
            RETURNING id, chatbot_id, filename, file_path, vector_path,
                      total_pages, total_chunks, status, created_at, updated_at
            """,
            (status, vector_path, total_pages, total_chunks, document_id),
        )
        return cur.fetchone()


def delete_document(conn: Conn, document_id: UUID) -> bool:
    with conn.cursor() as cur:
        cur.execute("DELETE FROM documents WHERE id = %s", (document_id,))
        return cur.rowcount > 0


# ---------------------------------------------------------------------------
# Conversations
# ---------------------------------------------------------------------------
def create_conversation(
    conn: Conn,
    *,
    chatbot_id: UUID,
    visitor_id: str | None = None,
) -> Row:
    with conn.cursor() as cur:
        cur.execute(
            """
            INSERT INTO conversations (chatbot_id, visitor_id)
            VALUES (%s, %s)
            RETURNING id, chatbot_id, visitor_id, created_at, updated_at
            """,
            (chatbot_id, visitor_id),
        )
        row = cur.fetchone()
        assert row is not None
        return row


def list_conversations_by_chatbot(conn: Conn, chatbot_id: UUID) -> list[Row]:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, chatbot_id, visitor_id, created_at, updated_at
            FROM conversations
            WHERE chatbot_id = %s
            ORDER BY updated_at DESC
            """,
            (chatbot_id,),
        )
        return cur.fetchall()


def delete_conversation(conn: Conn, conversation_id: UUID) -> bool:
    with conn.cursor() as cur:
        cur.execute(
            "DELETE FROM conversations WHERE id = %s", (conversation_id,)
        )
        return cur.rowcount > 0


# ---------------------------------------------------------------------------
# Messages
# ---------------------------------------------------------------------------
def create_message(
    conn: Conn,
    *,
    conversation_id: UUID,
    role: str,
    content: str,
) -> Row:
    with conn.cursor() as cur:
        cur.execute(
            """
            INSERT INTO messages (conversation_id, role, content)
            VALUES (%s, %s, %s)
            RETURNING id, conversation_id, role, content, created_at
            """,
            (conversation_id, role, content),
        )
        row = cur.fetchone()
        assert row is not None
        return row


def list_messages_by_conversation(
    conn: Conn,
    conversation_id: UUID,
) -> list[Row]:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, conversation_id, role, content, created_at
            FROM messages
            WHERE conversation_id = %s
            ORDER BY created_at ASC
            """,
            (conversation_id,),
        )
        return cur.fetchall()
