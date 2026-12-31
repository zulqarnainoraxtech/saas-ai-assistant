"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Globe,
  Palette,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ChatbotPreview } from "@/features/chatbots/components/chatbot-preview";
import { EmbedCode } from "@/features/chatbots/components/embed-code";
import { ChatInterface } from "@/features/chat/components/chat-interface";
import { ChatbotKnowledgeBase } from "@/features/knowledge-base/components/chatbot-knowledge-base";
import { useDocuments } from "@/features/knowledge-base/hooks/use-documents";
import {
  DEFAULT_THEME_COLOR,
  THEME_COLOR_PRESETS,
  getWebsiteName,
  isValidHexColor,
} from "@/features/chatbots/services/mock-chatbots";
import type { Chatbot } from "@/features/chatbots/types/chatbot";
import { formatWebsiteDate } from "@/features/websites/services/mock-websites";

interface ChatbotDetailsViewProps {
  chatbot: Chatbot;
}

export function ChatbotDetailsView({ chatbot }: ChatbotDetailsViewProps) {
  const [welcomeMessage, setWelcomeMessage] = useState(chatbot.welcomeMessage);
  const [inputPlaceholder, setInputPlaceholder] = useState(
    chatbot.inputPlaceholder
  );
  const [themeColor, setThemeColor] = useState(chatbot.themeColor);
  const [savedNotice, setSavedNotice] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const { documents, addUploadedDocument, deleteDocument } = useDocuments(
    chatbot.id
  );

  const websiteName = getWebsiteName(chatbot.websiteId);
  const safeColor = isValidHexColor(themeColor)
    ? themeColor
    : DEFAULT_THEME_COLOR;

  function handleSaveAppearance(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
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

        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="size-3 shrink-0 rounded-full"
              style={{ backgroundColor: safeColor }}
              aria-hidden="true"
            />
            <h2 className="text-2xl font-semibold tracking-tight">
              {chatbot.name}
            </h2>
            <Badge
              variant={chatbot.status === "Active" ? "secondary" : "outline"}
            >
              {chatbot.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Linked to {websiteName} · Manage appearance, knowledge base, and
            embed settings.
          </p>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(value) => {
          if (typeof value === "string") setActiveTab(value);
        }}
        className="gap-4"
      >
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="knowledge">Knowledge Base</TabsTrigger>
          <TabsTrigger value="installation">Installation</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Chatbot Information</CardTitle>
              <CardDescription>
                Core details and current configuration for this assistant.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Globe className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">Website</span>
                  <Link
                    href={`/dashboard/websites/${chatbot.websiteId}`}
                    className="text-sm font-medium hover:underline"
                  >
                    {websiteName}
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <BookOpen className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Documents
                  </span>
                  <span className="text-sm font-medium">
                    {chatbot.documentsCount} uploaded
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Calendar className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">Created</span>
                  <span className="text-sm font-medium">
                    {formatWebsiteDate(chatbot.createdAt)}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Palette className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Theme Color
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-medium">
                    <span
                      className="size-3 rounded-full border"
                      style={{ backgroundColor: safeColor }}
                    />
                    {safeColor}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Configuration Details</CardTitle>
              <CardDescription>
                Default greeting and input copy shown to website visitors.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Welcome Message
                </span>
                <p className="text-sm">{welcomeMessage}</p>
              </div>
              <Separator />
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Chat Input Placeholder
                </span>
                <p className="text-sm">{inputPlaceholder}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chat">
          <ChatInterface
            chatbotName={chatbot.name}
            inputPlaceholder={inputPlaceholder}
            themeColor={safeColor}
            documents={documents}
            onGoToKnowledgeBase={() => setActiveTab("knowledge")}
          />
        </TabsContent>

        <TabsContent value="appearance">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Customize Appearance</CardTitle>
                <CardDescription>
                  Changes update the live preview immediately (frontend state
                  only).
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={handleSaveAppearance}
                  className="flex flex-col gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="appearance-welcome">Welcome Message</Label>
                    <Textarea
                      id="appearance-welcome"
                      rows={3}
                      value={welcomeMessage}
                      onChange={(event) =>
                        setWelcomeMessage(event.target.value)
                      }
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="appearance-placeholder">
                      Chat Input Placeholder
                    </Label>
                    <Input
                      id="appearance-placeholder"
                      value={inputPlaceholder}
                      onChange={(event) =>
                        setInputPlaceholder(event.target.value)
                      }
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="appearance-color">
                      Primary Chatbot Color
                    </Label>
                    <div className="flex items-center gap-2">
                      <input
                        id="appearance-color"
                        type="color"
                        value={safeColor}
                        onChange={(event) => setThemeColor(event.target.value)}
                        className="h-8 w-10 cursor-pointer rounded-md border bg-background p-0.5"
                      />
                      <Input
                        value={themeColor}
                        onChange={(event) => setThemeColor(event.target.value)}
                        className="font-mono"
                        aria-label="Primary chatbot color hex"
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {THEME_COLOR_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setThemeColor(preset)}
                          className="size-5 rounded-full border ring-offset-2 transition-shadow hover:ring-2 hover:ring-ring"
                          style={{ backgroundColor: preset }}
                          aria-label={`Select color ${preset}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <Button type="submit">Save Preview</Button>
                    {savedNotice && (
                      <span className="text-xs text-muted-foreground">
                        Updated in local preview.
                      </span>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Live Widget Preview</CardTitle>
                <CardDescription>
                  Approximate look of the embedded chatbot on your website.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChatbotPreview
                  name={chatbot.name}
                  welcomeMessage={welcomeMessage}
                  inputPlaceholder={inputPlaceholder}
                  themeColor={safeColor}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="knowledge">
          <ChatbotKnowledgeBase
            chatbotId={chatbot.id}
            chatbotName={chatbot.name}
            documents={documents}
            onUploadSuccess={addUploadedDocument}
            onDeleteDocument={deleteDocument}
          />
        </TabsContent>

        <TabsContent value="installation">
          <EmbedCode chatbotId={chatbot.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
