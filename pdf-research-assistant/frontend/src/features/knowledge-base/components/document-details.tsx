"use client";

import { useState } from "react";
import {
  Bot,
  Calendar,
  FileText,
  Globe,
  HardDrive,
  Hash,
  Layers,
  SplitSquareVertical,
  Trash2,
} from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { DocumentStatusBadge } from "@/features/knowledge-base/components/document-status";
import {
  formatFileSize,
  getChatbotInfo,
} from "@/features/knowledge-base/services/mock-documents";
import type { KnowledgeDocument } from "@/features/knowledge-base/types/document";
import { formatWebsiteDate } from "@/features/websites/services/mock-websites";

interface DocumentDetailsProps {
  document: KnowledgeDocument | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDelete: (documentId: string) => void;
}

export function DocumentDetails({
  document,
  open,
  onOpenChange,
  onDelete,
}: DocumentDetailsProps) {
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  if (!document) return null;

  const { chatbotName, websiteName } = getChatbotInfo(document.chatbotId);

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-start gap-3 pr-6">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <FileText className="size-4" />
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <DialogTitle className="truncate text-base">
                  {document.filename}
                </DialogTitle>
                <DialogDescription>
                  Document metadata and indexing status.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">Status</span>
              <div className="flex items-center gap-2">
                <Badge variant="outline">
                  {document.source === "backend" ? "Uploaded" : "Mock Data"}
                </Badge>
                <DocumentStatusBadge status={document.status} />
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 sm:col-span-2">
                <Hash className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Document ID
                  </span>
                  <span className="truncate font-mono text-xs font-medium">
                    {document.id}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Bot className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">Chatbot</span>
                  <span className="text-sm font-medium">{chatbotName}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">Website</span>
                  <span className="text-sm font-medium">{websiteName}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <HardDrive className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    File Size
                  </span>
                  <span className="text-sm font-medium">
                    {formatFileSize(document.sizeBytes)}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Layers className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Total Pages
                  </span>
                  <span className="text-sm font-medium">{document.pages}</span>
                </div>
              </div>

              {typeof document.totalChunks === "number" && (
                <div className="flex items-start gap-2.5">
                  <SplitSquareVertical className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-muted-foreground">
                      Total Chunks
                    </span>
                    <span className="text-sm font-medium">
                      {document.totalChunks}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Uploaded
                  </span>
                  <span className="text-sm font-medium">
                    {formatWebsiteDate(document.uploadedAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-2 sm:justify-between">
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => setConfirmDeleteOpen(true)}
            >
              <Trash2 data-icon="inline-start" />
              Delete
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={confirmDeleteOpen} onOpenChange={setConfirmDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete document?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove{" "}
              <span className="font-medium text-foreground">
                {document.filename}
              </span>{" "}
              from {chatbotName}&apos;s knowledge base (local frontend state
              only).
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                onDelete(document.id);
                setConfirmDeleteOpen(false);
                onOpenChange(false);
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
