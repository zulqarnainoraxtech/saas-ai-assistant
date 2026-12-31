"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Globe,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DeleteWebsiteDialog } from "@/features/websites/components/delete-website-dialog";
import { WebsiteFormDialog } from "@/features/websites/components/website-form-dialog";
import {
  INITIAL_WEBSITES,
  formatWebsiteDate,
} from "@/features/websites/services/mock-websites";
import type {
  Website,
  WebsiteFormValues,
} from "@/features/websites/types/website";

export function WebsitesView() {
  const [websites, setWebsites] = useState<Website[]>(INITIAL_WEBSITES);
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingWebsite, setEditingWebsite] = useState<Website | null>(null);
  const [deletingWebsite, setDeletingWebsite] = useState<Website | null>(null);

  const filteredWebsites = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return websites;
    return websites.filter(
      (website) =>
        website.name.toLowerCase().includes(query) ||
        website.url.toLowerCase().includes(query)
    );
  }, [websites, searchQuery]);

  function handleOpenAdd() {
    setEditingWebsite(null);
    setFormOpen(true);
  }

  function handleOpenEdit(website: Website) {
    setEditingWebsite(website);
    setFormOpen(true);
  }

  function handleFormSubmit(values: WebsiteFormValues) {
    if (editingWebsite) {
      setWebsites((prev) =>
        prev.map((website) =>
          website.id === editingWebsite.id
            ? { ...website, name: values.name, url: values.url }
            : website
        )
      );
      return;
    }

    const newWebsite: Website = {
      id: `site-${Date.now()}`,
      name: values.name,
      url: values.url,
      chatbotsCount: 0,
      status: "Active",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setWebsites((prev) => [newWebsite, ...prev]);
  }

  function handleConfirmDelete(websiteId: string) {
    setWebsites((prev) => prev.filter((website) => website.id !== websiteId));
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight">Websites</h2>
          <p className="text-sm text-muted-foreground">
            Manage the websites connected to your AI PDF chatbots.
          </p>
        </div>

        <Button onClick={handleOpenAdd}>
          <Plus data-icon="inline-start" />
          Add Website
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle>Registered Websites</CardTitle>
            <CardDescription>
              {websites.length}{" "}
              {websites.length === 1 ? "website" : "websites"} in your workspace
            </CardDescription>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search websites..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="pl-8"
              aria-label="Search websites"
            />
          </div>
        </CardHeader>

        <CardContent>
          {websites.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed py-12 text-center">
              <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Globe className="size-5" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">No websites registered</p>
                <p className="text-xs text-muted-foreground">
                  Add your first website to start creating embedded AI chatbots.
                </p>
              </div>
              <Button size="sm" onClick={handleOpenAdd}>
                <Plus data-icon="inline-start" />
                Add Website
              </Button>
            </div>
          ) : filteredWebsites.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed py-10 text-center">
              <p className="text-sm font-medium">No matching websites</p>
              <p className="text-xs text-muted-foreground">
                No websites matched &ldquo;{searchQuery}&rdquo;.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Website</TableHead>
                    <TableHead>URL</TableHead>
                    <TableHead className="text-center">Chatbots</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredWebsites.map((website) => (
                    <TableRow key={website.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/dashboard/websites/${website.id}`}
                          className="hover:underline"
                        >
                          {website.name}
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        <a
                          href={website.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:text-foreground"
                        >
                          <span className="max-w-52 truncate">
                            {website.url}
                          </span>
                          <ExternalLink className="size-3 shrink-0" />
                        </a>
                      </TableCell>
                      <TableCell className="text-center">
                        {website.chatbotsCount}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatWebsiteDate(website.createdAt)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            website.status === "Active"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {website.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${website.name}`}
                              />
                            }
                          >
                            <MoreHorizontal />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuGroup>
                              <DropdownMenuItem
                                onClick={() => handleOpenEdit(website)}
                              >
                                <Pencil />
                                Edit
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                            <DropdownMenuGroup>
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={() => setDeletingWebsite(website)}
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

      <WebsiteFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        initialWebsite={editingWebsite}
        onSubmit={handleFormSubmit}
      />

      <DeleteWebsiteDialog
        website={deletingWebsite}
        open={Boolean(deletingWebsite)}
        onOpenChange={(open) => {
          if (!open) setDeletingWebsite(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
