"use client";

import { useState } from "react";
import { Eye, FileText, Trash2, Upload } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DocumentDetails } from "@/features/knowledge-base/components/document-details";
import { DocumentStatusBadge } from "@/features/knowledge-base/components/document-status";
import { DocumentUpload } from "@/features/knowledge-base/components/document-upload";
import { useDocuments } from "@/features/knowledge-base/hooks/use-documents";
import { formatFileSize } from "@/features/knowledge-base/services/mock-documents";
import type {
  KnowledgeDocument,
  UploadDocumentResponse,
} from "@/features/knowledge-base/types/document";
import { formatWebsiteDate } from "@/features/websites/services/mock-websites";

interface ChatbotKnowledgeBaseProps {
  chatbotId: string;
  chatbotName: string;
  documents?: KnowledgeDocument[];
  onUploadSuccess?: (
    response: UploadDocumentResponse,
    chatbotId: string,
    sizeBytes: number
  ) => void;
  onDeleteDocument?: (documentId: string) => void;
}

export function ChatbotKnowledgeBase({
  chatbotId,
  chatbotName,
  documents: controlledDocuments,
  onUploadSuccess: controlledUploadSuccess,
  onDeleteDocument: controlledDeleteDocument,
}: ChatbotKnowledgeBaseProps) {
  const localState = useDocuments(chatbotId);
  const documents = controlledDocuments ?? localState.documents;
  const addUploadedDocument =
    controlledUploadSuccess ?? localState.addUploadedDocument;
  const deleteDocument = controlledDeleteDocument ?? localState.deleteDocument;
  const [uploadOpen, setUploadOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] =
    useState<KnowledgeDocument | null>(null);
  const [deletingDocument, setDeletingDocument] =
    useState<KnowledgeDocument | null>(null);

  return (
    <>
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle>Knowledge Base Documents</CardTitle>
            <CardDescription>
              PDF documents attached specifically to {chatbotName}.
            </CardDescription>
          </div>

          <Button size="sm" onClick={() => setUploadOpen(true)}>
            <Upload data-icon="inline-start" />
            Upload PDF
          </Button>
        </CardHeader>

        <CardContent>
          {documents.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed py-10 text-center">
              <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <FileText className="size-5" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">No documents uploaded</p>
                <p className="text-xs text-muted-foreground">
                  Upload PDFs so {chatbotName} can answer questions from them.
                </p>
              </div>
              <Button size="sm" onClick={() => setUploadOpen(true)}>
                <Upload data-icon="inline-start" />
                Upload PDF
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-0">
              {documents.map((doc, index) => (
                <div key={doc.id}>
                  <div className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                        <FileText className="size-4" />
                      </div>
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <button
                          type="button"
                          onClick={() => setSelectedDocument(doc)}
                          className="truncate text-left text-sm font-medium hover:underline"
                        >
                          {doc.filename}
                        </button>
                        <span className="text-xs text-muted-foreground">
                          {doc.pages} pages
                          {typeof doc.totalChunks === "number"
                            ? ` · ${doc.totalChunks} chunks`
                            : ""}{" "}
                          · {formatFileSize(doc.sizeBytes)} ·{" "}
                          {formatWebsiteDate(doc.uploadedAt)}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <DocumentStatusBadge status={doc.status} />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setSelectedDocument(doc)}
                        aria-label={`View details for ${doc.filename}`}
                      >
                        <Eye />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setDeletingDocument(doc)}
                        aria-label={`Delete ${doc.filename}`}
                      >
                        <Trash2 className="text-destructive" />
                      </Button>
                    </div>
                  </div>
                  {index < documents.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <DocumentUpload
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        lockedChatbotId={chatbotId}
        lockedChatbotName={chatbotName}
        onUploadSuccess={addUploadedDocument}
      />

      <DocumentDetails
        document={selectedDocument}
        open={Boolean(selectedDocument)}
        onOpenChange={(open) => {
          if (!open) setSelectedDocument(null);
        }}
        onDelete={deleteDocument}
      />

      <AlertDialog
        open={Boolean(deletingDocument)}
        onOpenChange={(open) => {
          if (!open) setDeletingDocument(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete document?</AlertDialogTitle>
            <AlertDialogDescription>
              {deletingDocument ? (
                <>
                  This will remove{" "}
                  <span className="font-medium text-foreground">
                    {deletingDocument.filename}
                  </span>{" "}
                  from {chatbotName}&apos;s knowledge base.
                </>
              ) : (
                "This action removes the selected document."
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (deletingDocument) {
                  deleteDocument(deletingDocument.id);
                }
                setDeletingDocument(null);
              }}
            >
              Delete Document
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
