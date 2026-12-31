import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Bot,
  Calendar,
  ExternalLink,
  Globe,
  MessageSquare,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  INITIAL_WEBSITES,
  MOCK_WEBSITE_CHATBOTS,
  formatWebsiteDate,
} from "@/features/websites/services/mock-websites";

interface WebsiteDetailsPageProps {
  params: Promise<{ websiteId: string }>;
}

function WebsiteDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-36" />
        <Skeleton className="h-7 w-56" />
        <Skeleton className="h-4 w-72" />
      </div>
      <Skeleton className="h-36 w-full rounded-xl" />
      <Skeleton className="h-56 w-full rounded-xl" />
    </div>
  );
}

export default function WebsiteDetailsPage({
  params,
}: WebsiteDetailsPageProps) {
  return (
    <Suspense fallback={<WebsiteDetailsSkeleton />}>
      <WebsiteDetailsContent params={params} />
    </Suspense>
  );
}

async function WebsiteDetailsContent({
  params,
}: WebsiteDetailsPageProps) {
  const { websiteId } = await params;
  const website = INITIAL_WEBSITES.find((item) => item.id === websiteId);
  const chatbots = website ? (MOCK_WEBSITE_CHATBOTS[website.id] ?? []) : [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div>
          <Button
            variant="ghost"
            size="sm"
            render={<Link href="/dashboard/websites" />}
          >
            <ArrowLeft data-icon="inline-start" />
            Back to Websites
          </Button>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                {website ? website.name : "Website Preview"}
              </h2>
              {website && (
                <Badge
                  variant={
                    website.status === "Active" ? "secondary" : "outline"
                  }
                >
                  {website.status}
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {website
                ? "View website details and associated AI chatbots."
                : "This website was added locally in this session or does not exist in the mock dataset."}
            </p>
          </div>
        </div>
      </div>

      {website ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Website Information</CardTitle>
              <CardDescription>
                Basic configuration and status for this registered site.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Globe className="size-4" />
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">URL</span>
                  <a
                    href={website.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 truncate text-sm font-medium hover:underline"
                  >
                    <span className="truncate">{website.url}</span>
                    <ExternalLink className="size-3 shrink-0" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Bot className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Chatbots
                  </span>
                  <span className="text-sm font-medium">
                    {chatbots.length} associated
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Calendar className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Created
                  </span>
                  <span className="text-sm font-medium">
                    {formatWebsiteDate(website.createdAt)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Associated Chatbots</CardTitle>
              <CardDescription>
                Placeholder chatbot data linked to {website.name}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {chatbots.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed py-10 text-center">
                  <Bot className="size-5 text-muted-foreground" />
                  <p className="text-sm font-medium">No chatbots yet</p>
                  <p className="text-xs text-muted-foreground">
                    Chatbot creation will be added in a future step.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-0">
                  {chatbots.map((bot, index) => (
                    <div key={bot.id}>
                      <div className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 items-start gap-3">
                          <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                            <Bot className="size-4" />
                          </div>
                          <div className="flex min-w-0 flex-col gap-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-medium">
                                {bot.name}
                              </span>
                              <Badge
                                variant={
                                  bot.status === "Active"
                                    ? "secondary"
                                    : "outline"
                                }
                              >
                                {bot.status}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {bot.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-4 text-xs text-muted-foreground sm:pl-4">
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="size-3.5" />
                            {bot.documentsCount} docs
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MessageSquare className="size-3.5" />
                            {bot.conversationsCount} chats
                          </span>
                          <span>Updated {bot.updatedAt}</span>
                        </div>
                      </div>
                      {index < chatbots.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Globe className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">
                No persisted details for ID &ldquo;{websiteId}&rdquo;
              </p>
              <p className="max-w-md text-xs text-muted-foreground">
                Because websites are stored in local React state right now,
                newly added websites won&apos;t appear on this server-rendered
                detail page until backend APIs are connected.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
