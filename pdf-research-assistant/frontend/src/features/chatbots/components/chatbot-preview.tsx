"use client";

import { Bot, Send } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ChatbotPreviewProps {
  name: string;
  welcomeMessage: string;
  inputPlaceholder: string;
  themeColor: string;
}

export function ChatbotPreview({
  name,
  welcomeMessage,
  inputPlaceholder,
  themeColor,
}: ChatbotPreviewProps) {
  return (
    <Card className="mx-auto flex w-full max-w-sm flex-col gap-0 overflow-hidden p-0 shadow-sm">
      <div
        className="flex items-center gap-2.5 px-4 py-3 text-white"
        style={{ backgroundColor: themeColor }}
      >
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/20">
          <Bot className="size-4" />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold leading-tight">
            {name || "AI Assistant"}
          </span>
          <span className="text-[11px] leading-tight text-white/80">
            Online · Powered by PDF Assistant
          </span>
        </div>
      </div>

      <div className="flex min-h-56 flex-col gap-3 bg-muted/30 p-4">
        <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm border bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground shadow-xs">
          {welcomeMessage || "Hi! Ask me anything about our documents."}
        </div>

        <div
          className="max-w-[80%] self-end rounded-2xl rounded-tr-sm px-3.5 py-2 text-sm text-white"
          style={{ backgroundColor: themeColor }}
        >
          What is your refund policy?
        </div>

        <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm border bg-background px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground shadow-xs">
          Preview response will be generated from your uploaded PDF knowledge
          base.
        </div>
      </div>

      <div className="flex items-center gap-2 border-t bg-background p-3">
        <div className="flex h-9 flex-1 items-center rounded-lg border bg-muted/40 px-3 text-xs text-muted-foreground">
          <span className="truncate">
            {inputPlaceholder || "Type your question..."}
          </span>
        </div>
        <div
          className="flex size-9 shrink-0 items-center justify-center rounded-lg text-white"
          style={{ backgroundColor: themeColor }}
          aria-hidden="true"
        >
          <Send className="size-4" />
        </div>
      </div>
    </Card>
  );
}
