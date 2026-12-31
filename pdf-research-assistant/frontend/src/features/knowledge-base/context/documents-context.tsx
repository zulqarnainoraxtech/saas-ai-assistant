"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { INITIAL_DOCUMENTS } from "@/features/knowledge-base/services/mock-documents";
import type {
  KnowledgeDocument,
  UploadDocumentResponse,
} from "@/features/knowledge-base/types/document";

const STORAGE_KEY = "pdf-assistant:uploaded-documents";

interface DocumentsContextValue {
  documents: KnowledgeDocument[];
  addUploadedDocument: (
    response: UploadDocumentResponse,
    chatbotId: string,
    sizeBytes: number
  ) => KnowledgeDocument;
  deleteDocument: (documentId: string) => void;
}

const DocumentsContext = createContext<DocumentsContextValue | null>(null);

function loadStoredUploadedDocuments(): KnowledgeDocument[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as KnowledgeDocument[]) : [];
  } catch {
    return [];
  }
}

export function DocumentsProvider({ children }: { children: React.ReactNode }) {
  const [documents, setDocuments] =
    useState<KnowledgeDocument[]>(INITIAL_DOCUMENTS);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = loadStoredUploadedDocuments();
    if (stored.length > 0) {
      setDocuments((prev) => {
        const existingIds = new Set(prev.map((doc) => doc.id));
        const uniqueStored = stored.filter((doc) => !existingIds.has(doc.id));
        return uniqueStored.length > 0 ? [...uniqueStored, ...prev] : prev;
      });
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      const uploadedOnly = documents.filter((doc) => doc.source === "backend");
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(uploadedOnly));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [documents, isHydrated]);

  const addUploadedDocument = useCallback(
    (
      response: UploadDocumentResponse,
      chatbotId: string,
      sizeBytes: number
    ): KnowledgeDocument => {
      const newDocument: KnowledgeDocument = {
        id: response.document_id,
        filename: response.filename,
        chatbotId,
        sizeBytes,
        pages: response.total_pages,
        totalChunks: response.total_chunks,
        vectorPath: response.vector_path,
        uploadedAt: new Date().toISOString().slice(0, 10),
        status: "Indexed",
        source: "backend",
      };

      setDocuments((prev) => [newDocument, ...prev]);
      return newDocument;
    },
    []
  );

  const deleteDocument = useCallback((documentId: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== documentId));
  }, []);

  return (
    <DocumentsContext.Provider
      value={{ documents, addUploadedDocument, deleteDocument }}
    >
      {children}
    </DocumentsContext.Provider>
  );
}

export function useDocumentsContext() {
  const context = useContext(DocumentsContext);
  if (!context) {
    throw new Error(
      "useDocumentsContext must be used within a DocumentsProvider"
    );
  }
  return context;
}
