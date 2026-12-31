import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ChatbotDetailsView } from "@/features/chatbots/components/chatbot-details-view";
import { INITIAL_CHATBOTS } from "@/features/chatbots/services/mock-chatbots";

interface ChatbotDetailsPageProps {
  params: Promise<{ chatbotId: string }>;
}

function ChatbotDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-36" />
        <Skeleton className="h-7 w-56" />
        <Skeleton className="h-4 w-72" />
      </div>
      <Skeleton className="h-9 w-80" />
      <Skeleton className="h-56 w-full rounded-xl" />
    </div>
  );
}

export default function ChatbotDetailsPage({
  params,
}: ChatbotDetailsPageProps) {
  return (
    <Suspense fallback={<ChatbotDetailsSkeleton />}>
      <ChatbotDetailsContent params={params} />
    </Suspense>
  );
}

async function ChatbotDetailsContent({ params }: ChatbotDetailsPageProps) {
  const { chatbotId } = await params;
  const chatbot = INITIAL_CHATBOTS.find((item) => item.id === chatbotId);

  if (!chatbot) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <Button
            variant="ghost"
            size="sm"
            render={<Link href="/dashboard/chatbots" />}
          >
            <ArrowLeft data-icon="inline-start" />
            Back to Chatbots
          </Button>
        </div>

        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Bot className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">
                No persisted details for ID &ldquo;{chatbotId}&rdquo;
              </p>
              <p className="max-w-md text-xs text-muted-foreground">
                Because chatbots are stored in local React state right now,
                newly created chatbots won&apos;t appear on this detail page
                until backend APIs are connected.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <ChatbotDetailsView chatbot={chatbot} />;
}
