"use client";

import { AlertCircle, Bot, User } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "@/features/chat/types/chat-types";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  message: ChatMessageType;
  themeColor?: string;
}

function formatMessageTime(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function ChatMessage({ message, themeColor }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex items-start gap-2.5",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <div
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full border",
          isUser
            ? "border-transparent text-white"
            : message.isError
              ? "border-destructive/30 bg-destructive/10 text-destructive"
              : "bg-muted text-muted-foreground"
        )}
        style={isUser && themeColor ? { backgroundColor: themeColor } : undefined}
        aria-hidden="true"
      >
        {isUser ? (
          <User className="size-4" />
        ) : message.isError ? (
          <AlertCircle className="size-4" />
        ) : (
          <Bot className="size-4" />
        )}
      </div>

      <div
        className={cn(
          "flex max-w-[82%] flex-col gap-1 sm:max-w-[75%]",
          isUser ? "items-end" : "items-start"
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words",
            isUser
              ? "rounded-tr-sm text-white"
              : message.isError
                ? "rounded-tl-sm border border-destructive/30 bg-destructive/5 text-destructive"
                : "rounded-tl-sm border bg-background text-foreground shadow-xs"
          )}
          style={
            isUser
              ? { backgroundColor: themeColor || "var(--primary)" }
              : undefined
          }
        >
          {message.content}
        </div>
        <span className="px-1 text-[11px] text-muted-foreground">
          {formatMessageTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
