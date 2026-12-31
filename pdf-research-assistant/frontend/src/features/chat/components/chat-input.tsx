"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ChatInputProps {
  placeholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
  onSend: (question: string) => Promise<boolean> | boolean;
}

export function ChatInput({
  placeholder = "Ask a question about this PDF...",
  disabled = false,
  isLoading = false,
  onSend,
}: ChatInputProps) {
  const [value, setValue] = useState("");

  async function submit() {
    const trimmed = value.trim();
    if (!trimmed || disabled || isLoading) return;
    setValue("");
    await onSend(trimmed);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void submit();
    }
  }

  return (
    <div className="flex flex-col gap-1.5 border-t bg-background p-3 sm:p-4">
      <div className="flex items-end gap-2">
        <Textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled || isLoading}
          rows={1}
          className="max-h-32 min-h-10 resize-none py-2.5"
          aria-label="Ask a question"
        />
        <Button
          type="button"
          size="icon"
          disabled={disabled || isLoading || !value.trim()}
          onClick={() => void submit()}
          className="size-10 shrink-0"
          aria-label="Send message"
        >
          {isLoading ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Send />
          )}
        </Button>
      </div>
      <p className="text-[11px] text-muted-foreground">
        Press <kbd className="rounded border bg-muted px-1 py-0.5 text-[10px]">Enter</kbd>{" "}
        to send ·{" "}
        <kbd className="rounded border bg-muted px-1 py-0.5 text-[10px]">Shift + Enter</kbd>{" "}
        for a new line
      </p>
    </div>
  );
}
