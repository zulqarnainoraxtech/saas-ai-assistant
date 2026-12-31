"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Eye,
  FileText,
  MoreHorizontal,
  Search,
  Trash2,
  Upload,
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
import { INITIAL_CHATBOTS } from "@/features/chatbots/services/mock-chatbots";
import { DocumentDetails } from "@/features/knowledge-base/components/document-details";
import { DocumentStatusBadge } from "@/features/knowledge-base/components/document-status";
import { DocumentUpload } from "@/features/knowledge-base/components/document-upload";
import { useDocuments } from "@/features/knowledge-base/hooks/use-documents";
import {
  formatFileSize,
  getChatbotInfo,
} from "@/features/knowledge-base/services/mock-documents";
import type {
  DocumentStatus,
  KnowledgeDocument,
} from "@/features/knowledge-base/types/document";
import { formatWebsiteDate } from "@/features/websites/services/mock-websites";

type StatusFilter = "All" | DocumentStatus;

export function DocumentList() {
  const { documents, addUploadedDocument, deleteDocument } = useDocuments();
  const [searchQuery, setSearchQuery] = useState("");
  const [chatbotFilter, setChatbotFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] =
    useState<KnowledgeDocument | null>(null);
  const [deletingDocument, setDeletingDocument] =
    useState<KnowledgeDocument | null>(null);

  const selectedChatbotLabel =
    chatbotFilter === "All"
      ? "All Chatbots"
      : (INITIAL_CHATBOTS.find((bot) => bot.id === chatbotFilter)?.name ??
        "All Chatbots");

  const filteredDocuments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return documents.filter((doc) => {
      const matchesChatbot =
        chatbotFilter === "All" || doc.chatbotId === chatbotFilter;
      const matchesStatus =
        statusFilter === "All" || doc.status === statusFilter;
      if (!matchesChatbot || !matchesStatus) return false;
      if (!query) return true;
      const { chatbotName, websiteName } = getChatbotInfo(doc.chatbotId);
      return (
        doc.filename.toLowerCase().includes(query) ||
        chatbotName.toLowerCase().includes(query) ||
        websiteName.toLowerCase().includes(query)
      );
    });
  }, [documents, searchQuery, chatbotFilter, statusFilter]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight">
            Knowledge Base
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage PDF documents across all chatbots in your workspace.
          </p>
        </div>

        <Button onClick={() => setUploadOpen(true)}>
          <Upload data-icon="inline-start" />
          Upload PDF
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle>All Documents</CardTitle>
            <CardDescription>
              {documents.length}{" "}
              {documents.length === 1 ? "document" : "documents"} across your
              chatbots
            </CardDescription>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="pl-8"
                aria-label="Search documents"
              />
            </div>

            <Select
              value={chatbotFilter}
              onValueChange={(value) => {
                if (value) setChatbotFilter(value);
              }}
            >
              <SelectTrigger
                className="w-full sm:w-44"
                aria-label="Filter by chatbot"
              >
                <SelectValue>{selectedChatbotLabel}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="All">All Chatbots</SelectItem>
                  {INITIAL_CHATBOTS.map((bot) => (
                    <SelectItem key={bot.id} value={bot.id}>
                      {bot.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select
              value={statusFilter}
              onValueChange={(value) => {
                if (
                  value === "All" ||
                  value === "Pending" ||
                  value === "Processing" ||
                  value === "Indexed" ||
                  value === "Failed"
                ) {
                  setStatusFilter(value);
                }
              }}
            >
              <SelectTrigger
                className="w-full sm:w-36"
                aria-label="Filter by processing status"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="All">All Statuses</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Processing">Processing</SelectItem>
                  <SelectItem value="Indexed">Indexed</SelectItem>
                  <SelectItem value="Failed">Failed</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          {documents.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed py-12 text-center">
              <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <BookOpen className="size-5" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">No documents uploaded</p>
                <p className="text-xs text-muted-foreground">
                  Upload PDF files to build your chatbots&apos; knowledge bases.
                </p>
              </div>
              <Button size="sm" onClick={() => setUploadOpen(true)}>
                <Upload data-icon="inline-start" />
                Upload PDF
              </Button>
            </div>
          ) : filteredDocuments.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed py-10 text-center">
              <p className="text-sm font-medium">No matching documents</p>
              <p className="text-xs text-muted-foreground">
                Try adjusting your search query or filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document</TableHead>
                    <TableHead>Chatbot</TableHead>
                    <TableHead>Website</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead className="text-center">Pages</TableHead>
                    <TableHead className="text-center">Chunks</TableHead>
                    <TableHead>Uploaded</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDocuments.map((doc) => {
                    const { chatbotName, websiteName } = getChatbotInfo(
                      doc.chatbotId
                    );
                    return (
                      <TableRow key={doc.id}>
                        <TableCell className="font-medium">
                          <button
                            type="button"
                            onClick={() => setSelectedDocument(doc)}
                            className="inline-flex max-w-56 items-center gap-2 text-left hover:underline"
                          >
                            <FileText className="size-4 shrink-0 text-muted-foreground" />
                            <span className="truncate">{doc.filename}</span>
                          </button>
                        </TableCell>
                        <TableCell>
                          <Link
                            href={`/dashboard/chatbots/${doc.chatbotId}`}
                            className="text-muted-foreground hover:text-foreground hover:underline"
                          >
                            {chatbotName}
                          </Link>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {websiteName}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatFileSize(doc.sizeBytes)}
                        </TableCell>
                        <TableCell className="text-center">
                          {doc.pages}
                        </TableCell>
                        <TableCell className="text-center text-muted-foreground">
                          {typeof doc.totalChunks === "number"
                            ? doc.totalChunks
                            : "—"}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatWebsiteDate(doc.uploadedAt)}
                        </TableCell>
                        <TableCell>
                          <DocumentStatusBadge status={doc.status} />
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              render={
                                <Button
                                  variant="ghost"
                                  size="icon-sm"
                                  aria-label={`Actions for ${doc.filename}`}
                                />
                              }
                            >
                              <MoreHorizontal />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40">
                              <DropdownMenuGroup>
                                <DropdownMenuItem
                                  onClick={() => setSelectedDocument(doc)}
                                >
                                  <Eye />
                                  View Details
                                </DropdownMenuItem>
                              </DropdownMenuGroup>
                              <DropdownMenuSeparator />
                              <DropdownMenuGroup>
                                <DropdownMenuItem
                                  variant="destructive"
                                  onClick={() => setDeletingDocument(doc)}
                                >
                                  <Trash2 />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuGroup>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <DocumentUpload
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        onUploadSuccess={addUploadedDocument}
      />

      <DocumentDetails
        document={selectedDocument}
        open={Boolean(selectedDocument)}
        onOpenChange={(open) => {
          if (!open) setSelectedDocument(null);
        }}
        onDelete={deleteDocument}
      />

      <AlertDialog
        open={Boolean(deletingDocument)}
        onOpenChange={(open) => {
          if (!open) setDeletingDocument(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete document?</AlertDialogTitle>
            <AlertDialogDescription>
              {deletingDocument ? (
                <>
                  This will remove{" "}
                  <span className="font-medium text-foreground">
                    {deletingDocument.filename}
                  </span>{" "}
                  from your local knowledge base list.
                </>
              ) : (
                "This action removes the selected document from local state."
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (deletingDocument) {
                  deleteDocument(deletingDocument.id);
                }
                setDeletingDocument(null);
              }}
            >
              Delete Document
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
