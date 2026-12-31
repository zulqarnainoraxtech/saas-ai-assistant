"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bot,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CreateChatbotDialog } from "@/features/chatbots/components/create-chatbot-dialog";
import { EditChatbotDialog } from "@/features/chatbots/components/edit-chatbot-dialog";
import { useChatbots } from "@/features/chatbots/hooks/use-chatbots";
import { useDocuments } from "@/features/knowledge-base/hooks/use-documents";
import { getWebsiteName } from "@/features/chatbots/services/mock-chatbots";
import type {
  Chatbot,
  ChatbotStatus,
} from "@/features/chatbots/types/chatbot";
import {
  INITIAL_WEBSITES,
  formatWebsiteDate,
} from "@/features/websites/services/mock-websites";

type StatusFilter = "All" | ChatbotStatus;

export function ChatbotList() {
  const { chatbots, createChatbot, updateChatbot, deleteChatbot } =
    useChatbots();
  const { documents } = useDocuments();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [createOpen, setCreateOpen] = useState(false);
  const [editingChatbot, setEditingChatbot] = useState<Chatbot | null>(null);
  const [deletingChatbot, setDeletingChatbot] = useState<Chatbot | null>(null);

  const filteredChatbots = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return chatbots.filter((chatbot) => {
      const matchesStatus =
        statusFilter === "All" || chatbot.status === statusFilter;
      if (!matchesStatus) return false;
      if (!query) return true;
      const websiteName = getWebsiteName(chatbot.websiteId).toLowerCase();
      return (
        chatbot.name.toLowerCase().includes(query) ||
        websiteName.includes(query)
      );
    });
  }, [chatbots, searchQuery, statusFilter]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight">Chatbots</h2>
          <p className="text-sm text-muted-foreground">
            Create, customize, and manage embeddable AI chatbots for your
            websites.
          </p>
        </div>

        <Button onClick={() => setCreateOpen(true)}>
          <Plus data-icon="inline-start" />
          Create Chatbot
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle>Your Chatbots</CardTitle>
            <CardDescription>
              {chatbots.length} {chatbots.length === 1 ? "chatbot" : "chatbots"}{" "}
              configured across your websites
            </CardDescription>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search chatbots..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="pl-8"
                aria-label="Search chatbots"
              />
            </div>

            <Select
              value={statusFilter}
              onValueChange={(value) => {
                if (
                  value === "All" ||
                  value === "Active" ||
                  value === "Draft"
                ) {
                  setStatusFilter(value);
                }
              }}
            >
              <SelectTrigger className="w-full sm:w-36" aria-label="Filter by status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="All">All Statuses</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          {chatbots.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed py-12 text-center">
              <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Bot className="size-5" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">No chatbots yet</p>
                <p className="text-xs text-muted-foreground">
                  Create your first AI chatbot and attach it to a website.
                </p>
              </div>
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus data-icon="inline-start" />
                Create Chatbot
              </Button>
            </div>
          ) : filteredChatbots.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed py-10 text-center">
              <p className="text-sm font-medium">No matching chatbots</p>
              <p className="text-xs text-muted-foreground">
                Try adjusting your search query or status filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Chatbot</TableHead>
                    <TableHead>Website</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-center">Documents</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="w-12 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredChatbots.map((chatbot) => (
                    <TableRow key={chatbot.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/dashboard/chatbots/${chatbot.id}`}
                          className="inline-flex items-center gap-2 hover:underline"
                        >
                          <span
                            className="size-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: chatbot.themeColor }}
                            aria-hidden="true"
                          />
                          <span>{chatbot.name}</span>
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {getWebsiteName(chatbot.websiteId)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            chatbot.status === "Active"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {chatbot.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {
                          documents.filter(
                            (doc) => doc.chatbotId === chatbot.id
                          ).length
                        }
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatWebsiteDate(chatbot.createdAt)}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${chatbot.name}`}
                              />
                            }
                          >
                            <MoreHorizontal />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuGroup>
                              <DropdownMenuItem
                                render={
                                  <Link
                                    href={`/dashboard/chatbots/${chatbot.id}`}
                                  />
                                }
                              >
                                <Eye />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => setEditingChatbot(chatbot)}
                              >
                                <Pencil />
                                Edit
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                            <DropdownMenuGroup>
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={() => setDeletingChatbot(chatbot)}
                              >
                                <Trash2 />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <CreateChatbotDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        websites={INITIAL_WEBSITES}
        onSubmit={createChatbot}
      />

      <EditChatbotDialog
        chatbot={editingChatbot}
        open={Boolean(editingChatbot)}
        onOpenChange={(open) => {
          if (!open) setEditingChatbot(null);
        }}
        websites={INITIAL_WEBSITES}
        onSubmit={updateChatbot}
      />

      <AlertDialog
        open={Boolean(deletingChatbot)}
        onOpenChange={(open) => {
          if (!open) setDeletingChatbot(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete chatbot?</AlertDialogTitle>
            <AlertDialogDescription>
              {deletingChatbot ? (
                <>
                  This will remove{" "}
                  <span className="font-medium text-foreground">
                    {deletingChatbot.name}
                  </span>{" "}
                  from your local chatbot list. This only affects frontend state
                  in this preview.
                </>
              ) : (
                "This action removes the selected chatbot from local state."
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (deletingChatbot) {
                  deleteChatbot(deletingChatbot.id);
                }
                setDeletingChatbot(null);
              }}
            >
              Delete Chatbot
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
