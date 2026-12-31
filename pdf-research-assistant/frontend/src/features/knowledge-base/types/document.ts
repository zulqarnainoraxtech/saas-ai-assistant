export type DocumentStatus = "Pending" | "Processing" | "Indexed" | "Failed";

export interface UploadDocumentResponse {
  message: string;
  document_id: string;
  filename: string;
  total_pages: number;
  total_chunks: number;
  vector_path: string;
}

export interface KnowledgeDocument {
  id: string;
  filename: string;
  chatbotId: string;
  sizeBytes: number;
  pages: number;
  totalChunks?: number;
  vectorPath?: string;
  uploadedAt: string;
  status: DocumentStatus;
  source?: "backend" | "mock";
}
