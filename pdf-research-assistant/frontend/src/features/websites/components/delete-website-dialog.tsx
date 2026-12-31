"use client";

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
import type { Website } from "@/features/websites/types/website";

interface DeleteWebsiteDialogProps {
  website: Website | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (websiteId: string) => void;
}

export function DeleteWebsiteDialog({
  website,
  open,
  onOpenChange,
  onConfirm,
}: DeleteWebsiteDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete website?</AlertDialogTitle>
          <AlertDialogDescription>
            {website ? (
              <>
                This will remove{" "}
                <span className="font-medium text-foreground">
                  {website.name}
                </span>{" "}
                from your workspace list. This action only affects local state
                in this preview.
              </>
            ) : (
              "This action will remove the selected website from your workspace."
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => {
              if (website) {
                onConfirm(website.id);
              }
              onOpenChange(false);
            }}
          >
            Delete Website
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
