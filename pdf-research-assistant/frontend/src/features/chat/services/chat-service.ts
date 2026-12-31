import axios from "axios";
import { apiClient } from "@/lib/api-client";
import type {
  ChatRequest,
  ChatResponse,
} from "@/features/chat/types/chat-types";

interface FastApiErrorBody {
  detail?: string;
}

export async function sendChatMessage(
  documentId: string,
  question: string
): Promise<ChatResponse> {
  const trimmedQuestion = question.trim();

  if (!documentId.trim()) {
    throw new Error("Please select an uploaded PDF document first.");
  }

  if (!trimmedQuestion) {
    throw new Error("Question cannot be empty.");
  }

  const payload: ChatRequest = {
    document_id: documentId,
    question: trimmedQuestion,
  };

  try {
    const response = await apiClient.post<ChatResponse>("/api/chat/", payload);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError<FastApiErrorBody>(error)) {
      if (!error.response) {
        throw new Error(
          "Could not reach the backend server. Make sure FastAPI is running on http://127.0.0.1:8000."
        );
      }

      const status = error.response.status;
      const detail = error.response.data?.detail;

      if (status === 404) {
        throw new Error(
          "Document not found on the backend. Please re-upload the PDF and try again."
        );
      }

      if (status === 400) {
        throw new Error(detail || "Question cannot be empty.");
      }

      if (typeof detail === "string" && detail.trim()) {
        throw new Error(detail);
      }

      throw new Error("Failed to generate an AI response. Please try again.");
    }

    throw error instanceof Error
      ? error
      : new Error("An unexpected error occurred while sending your message.");
  }
}
