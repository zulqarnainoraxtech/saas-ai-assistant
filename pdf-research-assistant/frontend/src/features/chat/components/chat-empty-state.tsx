"use client";

import { Bot, Sparkles, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

const SUGGESTED_QUESTIONS = [
  "What is this PDF about?",
  "Summarize the key points from this document.",
  "What are the most important takeaways?",
  "List any deadlines, dates, or action items mentioned.",
];

interface ChatEmptyStateProps {
  hasDocument: boolean;
  documentName?: string;
  onSelectSuggestion: (question: string) => void;
  onUploadClick?: () => void;
}

export function ChatEmptyState({
  hasDocument,
  documentName,
  onSelectSuggestion,
  onUploadClick,
}: ChatEmptyStateProps) {
  if (!hasDocument) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-12 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Upload className="size-5" />
        </div>
        <div className="flex max-w-sm flex-col gap-1">
          <p className="text-sm font-medium">No uploaded PDF available yet</p>
          <p className="text-xs text-muted-foreground">
            Upload and index a PDF in the Knowledge Base tab first to start
            asking questions with your AI assistant.
          </p>
        </div>
        {onUploadClick && (
          <Button size="sm" onClick={onUploadClick}>
            <Upload data-icon="inline-start" />
            Go to Knowledge Base
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-4 py-10 text-center">
      <div className="flex flex-col items-center gap-2">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Bot className="size-5" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium">
            Ask anything about{" "}
            <span className="font-semibold">{documentName}</span>
          </p>
          <p className="max-w-md text-xs text-muted-foreground">
            Answers are generated strictly from the indexed PDF chunks via your
            FastAPI RAG pipeline.
          </p>
        </div>
      </div>

      <div className="grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
        {SUGGESTED_QUESTIONS.map((question) => (
          <button
            key={question}
            type="button"
            onClick={() => onSelectSuggestion(question)}
            className="flex items-start gap-2 rounded-lg border bg-background px-3 py-2.5 text-left text-xs text-foreground transition-colors hover:bg-muted/60"
          >
            <Sparkles className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
            <span>{question}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
