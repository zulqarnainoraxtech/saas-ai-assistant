"use client";

import { useRef, useState } from "react";
import { sendChatMessage } from "@/features/chat/services/chat-service";
import type { ChatMessage } from "@/features/chat/types/chat-types";

export function useChat() {
  const [messagesByDocument, setMessagesByDocument] = useState<
    Record<string, ChatMessage[]>
  >({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sendingRef = useRef(false);

  function getMessages(documentId: string): ChatMessage[] {
    if (!documentId) return [];
    return messagesByDocument[documentId] ?? [];
  }

  async function sendMessage(documentId: string, question: string) {
    const trimmed = question.trim();
    if (!documentId) {
      setError("Please select an uploaded PDF document first.");
      return false;
    }
    if (!trimmed) {
      setError("Question cannot be empty.");
      return false;
    }
    if (sendingRef.current || isLoading) {
      return false;
    }

    sendingRef.current = true;
    setIsLoading(true);
    setError(null);

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    setMessagesByDocument((prev) => ({
      ...prev,
      [documentId]: [...(prev[documentId] ?? []), userMessage],
    }));

    try {
      const response = await sendChatMessage(documentId, trimmed);

      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now()}-assistant`,
        role: "assistant",
        content: response.answer,
        timestamp: new Date().toISOString(),
      };

      setMessagesByDocument((prev) => ({
        ...prev,
        [documentId]: [...(prev[documentId] ?? []), assistantMessage],
      }));
      return true;
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Failed to generate an AI response.";

      setError(errorMessage);
      setMessagesByDocument((prev) => ({
        ...prev,
        [documentId]: [
          ...(prev[documentId] ?? []),
          {
            id: `msg-${Date.now()}-error`,
            role: "assistant",
            content: errorMessage,
            timestamp: new Date().toISOString(),
            isError: true,
          },
        ],
      }));
      return false;
    } finally {
      sendingRef.current = false;
      setIsLoading(false);
    }
  }

  function clearError() {
    setError(null);
  }

  return {
    getMessages,
    sendMessage,
    isLoading,
    error,
    clearError,
  };
}
