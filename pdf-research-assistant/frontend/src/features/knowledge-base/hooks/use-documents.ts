"use client";

import { useEffect, useRef, useState } from "react";
import { INITIAL_DOCUMENTS } from "@/features/knowledge-base/services/mock-documents";
import type { KnowledgeDocument } from "@/features/knowledge-base/types/document";

export function useDocuments(initialChatbotId?: string) {
  const [documents, setDocuments] = useState<KnowledgeDocument[]>(() =>
    initialChatbotId
      ? INITIAL_DOCUMENTS.filter((doc) => doc.chatbotId === initialChatbotId)
      : INITIAL_DOCUMENTS
  );
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      timersRef.current = [];
    };
  }, []);

  function addDocuments(files: File[], chatbotId: string) {
    const today = new Date().toISOString().slice(0, 10);
    const created: KnowledgeDocument[] = files.map((file, index) => ({
      id: `doc-${Date.now()}-${index}`,
      filename: file.name,
      chatbotId,
      sizeBytes: file.size,
      pages: Math.max(1, Math.round(file.size / 65_000)),
      uploadedAt: today,
      status: "Pending",
    }));

    setDocuments((prev) => [...created, ...prev]);

    // Simulate backend processing lifecycle (Pending -> Processing -> Indexed)
    created.forEach((doc, index) => {
      const toProcessing = window.setTimeout(() => {
        setDocuments((prev) =>
          prev.map((item) =>
            item.id === doc.id ? { ...item, status: "Processing" } : item
          )
        );
      }, 1500 + index * 400);

      const toIndexed = window.setTimeout(() => {
        setDocuments((prev) =>
          prev.map((item) =>
            item.id === doc.id ? { ...item, status: "Indexed" } : item
          )
        );
      }, 4000 + index * 600);

      timersRef.current.push(toProcessing, toIndexed);
    });
  }

  function deleteDocument(documentId: string) {
    setDocuments((prev) => prev.filter((doc) => doc.id !== documentId));
  }

  return {
    documents,
    addDocuments,
    deleteDocument,
  };
}
