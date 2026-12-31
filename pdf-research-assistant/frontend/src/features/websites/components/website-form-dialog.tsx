"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { validateWebsiteUrl } from "@/features/websites/services/mock-websites";
import type {
  Website,
  WebsiteFormValues,
} from "@/features/websites/types/website";

interface WebsiteFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialWebsite?: Website | null;
  onSubmit: (values: WebsiteFormValues) => void;
}

interface FormErrors {
  name?: string;
  url?: string;
}

export function WebsiteFormDialog({
  open,
  onOpenChange,
  initialWebsite,
  onSubmit,
}: WebsiteFormDialogProps) {
  const isEditing = Boolean(initialWebsite);

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (open) {
      setName(initialWebsite?.name ?? "");
      setUrl(initialWebsite?.url ?? "");
      setErrors({});
    }
  }, [open, initialWebsite]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedUrl = url.trim();
    const nextErrors: FormErrors = {};

    if (!trimmedName) {
      nextErrors.name = "Website name is required.";
    }

    const urlError = validateWebsiteUrl(trimmedUrl);
    if (urlError) {
      nextErrors.url = urlError;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({ name: trimmedName, url: trimmedUrl });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Website" : "Add Website"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update the display name or URL for this website."
              : "Register a website so you can attach AI chatbots and PDF knowledge bases."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-2">
            <Label htmlFor="website-name">Website Name</Label>
            <Input
              id="website-name"
              placeholder="e.g. Acme Docs"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="website-url">Website URL</Label>
            <Input
              id="website-url"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(event) => {
                setUrl(event.target.value);
                if (errors.url) {
                  setErrors((prev) => ({ ...prev, url: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.url)}
            />
            {errors.url && (
              <p className="text-xs text-destructive">{errors.url}</p>
            )}
          </div>

          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {isEditing ? "Save Changes" : "Add Website"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
