export interface ChatRequest {
  document_id: string;
  question: string;
}

export interface ChatResponse {
  success: boolean;
  question: string;
  answer: string;
}

export type ChatMessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatMessageRole;
  content: string;
  timestamp: string;
  isError?: boolean;
}
