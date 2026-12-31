"use client";

import { useMemo } from "react";
import { useDocumentsContext } from "@/features/knowledge-base/context/documents-context";

export function useDocuments(chatbotId?: string) {
  const { documents: allDocuments, addUploadedDocument, deleteDocument } =
    useDocumentsContext();

  const documents = useMemo(
    () =>
      chatbotId
        ? allDocuments.filter((doc) => doc.chatbotId === chatbotId)
        : allDocuments,
    [allDocuments, chatbotId]
  );

  return {
    documents,
    addUploadedDocument,
    deleteDocument,
  };
}
