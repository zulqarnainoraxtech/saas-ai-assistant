"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buildEmbedSnippet } from "@/features/chatbots/services/mock-chatbots";

interface EmbedCodeProps {
  chatbotId: string;
}

export function EmbedCode({ chatbotId }: EmbedCodeProps) {
  const [copied, setCopied] = useState(false);
  const snippet = buildEmbedSnippet(chatbotId);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <CardTitle>Website Embed Script</CardTitle>
          <CardDescription>
            Paste this placeholder snippet just before the closing{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">&lt;/body&gt;</code>{" "}
            tag on your website. The live widget script will be connected in a
            future step.
          </CardDescription>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="shrink-0"
        >
          {copied ? (
            <>
              <Check data-icon="inline-start" />
              Copied
            </>
          ) : (
            <>
              <Copy data-icon="inline-start" />
              Copy Code
            </>
          )}
        </Button>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <pre className="overflow-x-auto rounded-lg border bg-muted/50 p-4 font-mono text-xs leading-relaxed text-foreground">
          <code>{snippet}</code>
        </pre>

        <p className="text-xs text-muted-foreground">
          Chatbot ID:{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">
            {chatbotId}
          </code>
        </p>
      </CardContent>
    </Card>
  );
}
