import axios from "axios";
import { apiClient } from "@/lib/api-client";
import type { UploadDocumentResponse } from "@/features/knowledge-base/types/document";

interface FastApiErrorBody {
  detail?: string;
}

export async function uploadDocument(
  file: File,
  onUploadProgress?: (percent: number) => void
): Promise<UploadDocumentResponse> {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await apiClient.post<UploadDocumentResponse>(
      "/api/documents/upload",
      formData,
      {
        // Let Axios/browser generate the multipart/form-data boundary automatically
        headers: {
          "Content-Type": undefined,
        },
        onUploadProgress: (event) => {
          if (onUploadProgress && event.total) {
            const percent = Math.round((event.loaded * 100) / event.total);
            onUploadProgress(Math.min(Math.max(percent, 0), 100));
          }
        },
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError<FastApiErrorBody>(error)) {
      const detail = error.response?.data?.detail;
      if (typeof detail === "string" && detail.trim()) {
        throw new Error(detail);
      }
      if (!error.response) {
        throw new Error(
          "Could not reach the backend server. Make sure FastAPI is running."
        );
      }
      throw new Error(error.message || "Failed to upload PDF.");
    }

    throw error instanceof Error
      ? error
      : new Error("An unexpected error occurred while uploading the PDF.");
  }
}
