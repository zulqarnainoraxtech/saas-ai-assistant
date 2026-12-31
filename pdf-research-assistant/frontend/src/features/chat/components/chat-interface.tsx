"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Bot, FileText, Loader2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChatEmptyState } from "@/features/chat/components/chat-empty-state";
import { ChatInput } from "@/features/chat/components/chat-input";
import { ChatMessage } from "@/features/chat/components/chat-message";
import { useChat } from "@/features/chat/hooks/use-chat";
import type { KnowledgeDocument } from "@/features/knowledge-base/types/document";

interface ChatInterfaceProps {
  chatbotName: string;
  inputPlaceholder?: string;
  themeColor?: string;
  documents: KnowledgeDocument[];
  onGoToKnowledgeBase?: () => void;
}

export function ChatInterface({
  chatbotName,
  inputPlaceholder,
  themeColor,
  documents,
  onGoToKnowledgeBase,
}: ChatInterfaceProps) {
  const readyDocuments = documents.filter(
    (doc) => doc.status === "Indexed" && doc.source === "backend"
  );

  const [selectedDocumentId, setSelectedDocumentId] = useState(
    readyDocuments[0]?.id ?? ""
  );
  const bottomRef = useRef<HTMLDivElement>(null);
  const { getMessages, sendMessage, isLoading, error, clearError } = useChat();

  const activeDocument =
    readyDocuments.find((doc) => doc.id === selectedDocumentId) ??
    readyDocuments[0] ??
    null;

  const activeDocumentId = activeDocument?.id ?? "";
  const messages = getMessages(activeDocumentId);

  useEffect(() => {
    if (
      activeDocument &&
      activeDocument.id !== selectedDocumentId
    ) {
      setSelectedDocumentId(activeDocument.id);
    }
  }, [activeDocument, selectedDocumentId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isLoading]);

  async function handleSend(question: string) {
    if (!activeDocumentId) return false;
    return sendMessage(activeDocumentId, question);
  }

  return (
    <Card className="flex flex-col gap-0 overflow-hidden p-0">
      <CardHeader className="flex flex-col gap-3 border-b bg-background p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">
              Chat with {chatbotName}
            </CardTitle>
            {activeDocument && (
              <Badge variant="secondary" className="font-mono text-[10px]">
                {activeDocument.pages} pages
              </Badge>
            )}
          </div>
          <CardDescription>
            Ask questions about an uploaded PDF powered by FastAPI + LangChain +
            FAISS.
          </CardDescription>
        </div>

        {readyDocuments.length > 0 && (
          <div className="w-full sm:w-64">
            <Select
              value={activeDocumentId}
              onValueChange={(value) => {
                if (value) {
                  setSelectedDocumentId(value);
                  clearError();
                }
              }}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full" aria-label="Select PDF document">
                <SelectValue placeholder="Select uploaded PDF">
                  {activeDocument ? (
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                      <FileText className="size-3.5 shrink-0 text-muted-foreground" />
                      <span className="truncate">{activeDocument.filename}</span>
                    </span>
                  ) : undefined}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {readyDocuments.map((doc) => (
                    <SelectItem key={doc.id} value={doc.id}>
                      {doc.filename}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        )}
      </CardHeader>

      <CardContent className="flex h-[520px] flex-col p-0">
        {error && (
          <div className="flex items-center justify-between gap-2 border-b border-destructive/30 bg-destructive/5 px-4 py-2 text-xs text-destructive">
            <div className="flex min-w-0 items-center gap-2">
              <AlertCircle className="size-3.5 shrink-0" />
              <span className="truncate">{error}</span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={clearError}
              aria-label="Dismiss error"
            >
              <X />
            </Button>
          </div>
        )}

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto bg-muted/20 p-4">
          {!activeDocument || messages.length === 0 ? (
            <ChatEmptyState
              hasDocument={Boolean(activeDocument)}
              documentName={activeDocument?.filename}
              onSelectSuggestion={(question) => void handleSend(question)}
              onUploadClick={onGoToKnowledgeBase}
            />
          ) : (
            <>
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  themeColor={themeColor}
                />
              ))}

              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full border bg-muted text-muted-foreground">
                    <Bot className="size-4" />
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm border bg-background px-4 py-2.5 text-sm text-muted-foreground shadow-xs">
                    <Loader2 className="size-3.5 animate-spin" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </>
          )}
        </div>

        <ChatInput
          placeholder={
            activeDocument
              ? inputPlaceholder || `Ask a question about ${activeDocument.filename}...`
              : "Upload a PDF in Knowledge Base first..."
          }
          disabled={!activeDocument}
          isLoading={isLoading}
          onSend={handleSend}
        />
      </CardContent>
    </Card>
  );
}
