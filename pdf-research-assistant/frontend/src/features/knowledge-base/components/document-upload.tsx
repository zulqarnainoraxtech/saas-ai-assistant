"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { INITIAL_CHATBOTS } from "@/features/chatbots/services/mock-chatbots";
import {
  MAX_PDF_SIZE_BYTES,
  formatFileSize,
} from "@/features/knowledge-base/services/mock-documents";
import { cn } from "@/lib/utils";

interface DocumentUploadProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lockedChatbotId?: string;
  lockedChatbotName?: string;
  onUploadComplete: (files: File[], chatbotId: string) => void;
}

export function DocumentUpload({
  open,
  onOpenChange,
  lockedChatbotId,
  lockedChatbotName,
  onUploadComplete,
}: DocumentUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const progressTimerRef = useRef<number | null>(null);

  const [selectedChatbotId, setSelectedChatbotId] = useState(
    lockedChatbotId ?? INITIAL_CHATBOTS[0]?.id ?? ""
  );
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (open) {
      setSelectedChatbotId(lockedChatbotId ?? INITIAL_CHATBOTS[0]?.id ?? "");
      setSelectedFiles([]);
      setIsDragging(false);
      setErrors([]);
      setUploading(false);
      setProgress(0);
    }
    return () => {
      if (progressTimerRef.current !== null) {
        window.clearInterval(progressTimerRef.current);
        progressTimerRef.current = null;
      }
    };
  }, [open, lockedChatbotId]);

  const selectedChatbotLabel =
    lockedChatbotName ??
    INITIAL_CHATBOTS.find((bot) => bot.id === selectedChatbotId)?.name;

  function addFiles(incoming: FileList | null) {
    if (!incoming || incoming.length === 0) return;

    const nextErrors: string[] = [];
    const accepted: File[] = [];

    Array.from(incoming).forEach((file) => {
      const isPdf =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");
      if (!isPdf) {
        nextErrors.push(`${file.name}: Only PDF files are supported.`);
        return;
      }
      if (file.size > MAX_PDF_SIZE_BYTES) {
        nextErrors.push(`${file.name}: Exceeds the 10 MB file-size limit.`);
        return;
      }
      accepted.push(file);
    });

    setErrors(nextErrors);

    if (accepted.length > 0) {
      setSelectedFiles((prev) => {
        const existingKeys = new Set(
          prev.map((file) => `${file.name}-${file.size}`)
        );
        const unique = accepted.filter(
          (file) => !existingKeys.has(`${file.name}-${file.size}`)
        );
        return [...prev, ...unique];
      });
    }
  }

  function removeFile(indexToRemove: number) {
    setSelectedFiles((prev) =>
      prev.filter((_, index) => index !== indexToRemove)
    );
  }

  function handleStartUpload() {
    const targetChatbotId = lockedChatbotId ?? selectedChatbotId;
    const nextErrors: string[] = [];

    if (!targetChatbotId) {
      nextErrors.push("Please select a chatbot for these documents.");
    }
    if (selectedFiles.length === 0) {
      nextErrors.push("Please select at least one PDF file to upload.");
    }
    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors([]);
    setUploading(true);
    setProgress(10);

    progressTimerRef.current = window.setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + 18, 100);
        if (next >= 100) {
          if (progressTimerRef.current !== null) {
            window.clearInterval(progressTimerRef.current);
            progressTimerRef.current = null;
          }
          onUploadComplete(selectedFiles, targetChatbotId);
          window.setTimeout(() => {
            setUploading(false);
            onOpenChange(false);
          }, 250);
        }
        return next;
      });
    }, 180);
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !uploading && onOpenChange(next)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Upload PDF Documents</DialogTitle>
          <DialogDescription>
            {lockedChatbotName
              ? `Add PDF files to ${lockedChatbotName}'s knowledge base (max 10 MB per file).`
              : "Upload one or more PDFs and assign them to a specific chatbot (max 10 MB per file)."}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          {!lockedChatbotId && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="upload-chatbot-select">Associated Chatbot</Label>
              <Select
                value={selectedChatbotId}
                onValueChange={(value) => {
                  if (value) setSelectedChatbotId(value);
                }}
                disabled={uploading}
              >
                <SelectTrigger id="upload-chatbot-select" className="w-full">
                  <SelectValue placeholder="Select a chatbot">
                    {selectedChatbotLabel}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {INITIAL_CHATBOTS.map((bot) => (
                      <SelectItem key={bot.id} value={bot.id}>
                        {bot.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          )}

          <div
            onDragOver={(event) => {
              event.preventDefault();
              if (!uploading) setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setIsDragging(false);
              if (!uploading) addFiles(event.dataTransfer.files);
            }}
            onClick={() => !uploading && inputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (
                !uploading &&
                (event.key === "Enter" || event.key === " ")
              ) {
                event.preventDefault();
                inputRef.current?.click();
              }
            }}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-8 text-center transition-colors",
              isDragging
                ? "border-primary bg-muted/60"
                : "border-border hover:border-primary/50 hover:bg-muted/30",
              uploading && "pointer-events-none opacity-60"
            )}
          >
            <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Upload className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium">
                Drop PDF files here, or click to browse
              </p>
              <p className="text-xs text-muted-foreground">
                PDF only · Multiple files supported · Up to 10 MB each
              </p>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              multiple
              className="hidden"
              onChange={(event) => {
                addFiles(event.target.files);
                event.target.value = "";
              }}
            />
          </div>

          {errors.length > 0 && (
            <div className="flex flex-col gap-1 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-xs text-destructive">
              {errors.map((error, index) => (
                <p key={index}>{error}</p>
              ))}
            </div>
          )}

          {selectedFiles.length > 0 && (
            <div className="flex max-h-40 flex-col gap-2 overflow-y-auto">
              {selectedFiles.map((file, index) => (
                <div
                  key={`${file.name}-${file.size}`}
                  className="flex items-center justify-between gap-2 rounded-md border bg-muted/20 px-3 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <FileText className="size-4 shrink-0 text-muted-foreground" />
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-xs font-medium">
                        {file.name}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {formatFileSize(file.size)}
                      </span>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    disabled={uploading}
                    onClick={() => removeFile(index)}
                    aria-label={`Remove ${file.name}`}
                  >
                    <X />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {uploading && (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Uploading {selectedFiles.length} file(s)...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={uploading}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={uploading || selectedFiles.length === 0}
            onClick={handleStartUpload}
          >
            {uploading
              ? "Uploading..."
              : `Upload ${selectedFiles.length > 0 ? `(${selectedFiles.length})` : "PDF"}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
