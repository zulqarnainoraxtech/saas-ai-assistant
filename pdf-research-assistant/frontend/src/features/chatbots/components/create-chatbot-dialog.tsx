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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  DEFAULT_THEME_COLOR,
  THEME_COLOR_PRESETS,
  isValidHexColor,
} from "@/features/chatbots/services/mock-chatbots";
import type {
  ChatbotFormValues,
  ChatbotStatus,
} from "@/features/chatbots/types/chatbot";
import type { Website } from "@/features/websites/types/website";

interface CreateChatbotDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  websites: Website[];
  onSubmit: (values: ChatbotFormValues) => void;
}

interface FormErrors {
  name?: string;
  websiteId?: string;
  welcomeMessage?: string;
  inputPlaceholder?: string;
  themeColor?: string;
}

export function CreateChatbotDialog({
  open,
  onOpenChange,
  websites,
  onSubmit,
}: CreateChatbotDialogProps) {
  const [name, setName] = useState("");
  const [websiteId, setWebsiteId] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState(
    "Hi! Ask me anything about our uploaded documents."
  );
  const [inputPlaceholder, setInputPlaceholder] = useState(
    "Type your question..."
  );
  const [themeColor, setThemeColor] = useState(DEFAULT_THEME_COLOR);
  const [status, setStatus] = useState<ChatbotStatus>("Draft");
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (open) {
      setName("");
      setWebsiteId(websites[0]?.id ?? "");
      setWelcomeMessage("Hi! Ask me anything about our uploaded documents.");
      setInputPlaceholder("Type your question...");
      setThemeColor(DEFAULT_THEME_COLOR);
      setStatus("Draft");
      setErrors({});
    }
  }, [open, websites]);

  const selectedWebsiteName = websites.find(
    (website) => website.id === websiteId
  )?.name;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Chatbot name is required.";
    if (!websiteId) nextErrors.websiteId = "Please select a website.";
    if (!welcomeMessage.trim())
      nextErrors.welcomeMessage = "Welcome message is required.";
    if (!inputPlaceholder.trim())
      nextErrors.inputPlaceholder = "Input placeholder is required.";
    if (!isValidHexColor(themeColor))
      nextErrors.themeColor = "Enter a valid hex color (e.g. #18181b).";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      name: name.trim(),
      websiteId,
      welcomeMessage: welcomeMessage.trim(),
      inputPlaceholder: inputPlaceholder.trim(),
      themeColor: themeColor.trim(),
      status,
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create Chatbot</DialogTitle>
          <DialogDescription>
            Configure a new AI chatbot linked to one of your registered
            websites.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="create-bot-name">Chatbot Name</Label>
              <Input
                id="create-bot-name"
                placeholder="e.g. Help Center Bot"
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
              <Label htmlFor="create-bot-website">Website</Label>
              <Select
                value={websiteId}
                onValueChange={(value) => {
                  if (value) {
                    setWebsiteId(value);
                    if (errors.websiteId) {
                      setErrors((prev) => ({ ...prev, websiteId: undefined }));
                    }
                  }
                }}
              >
                <SelectTrigger id="create-bot-website" className="w-full">
                  <SelectValue placeholder="Select website">
                    {selectedWebsiteName}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {websites.map((website) => (
                      <SelectItem key={website.id} value={website.id}>
                        {website.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.websiteId && (
                <p className="text-xs text-destructive">{errors.websiteId}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="create-bot-welcome">Welcome Message</Label>
            <Textarea
              id="create-bot-welcome"
              rows={2}
              value={welcomeMessage}
              onChange={(event) => {
                setWelcomeMessage(event.target.value);
                if (errors.welcomeMessage) {
                  setErrors((prev) => ({ ...prev, welcomeMessage: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.welcomeMessage)}
            />
            {errors.welcomeMessage && (
              <p className="text-xs text-destructive">
                {errors.welcomeMessage}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="create-bot-placeholder">Input Placeholder</Label>
            <Input
              id="create-bot-placeholder"
              value={inputPlaceholder}
              onChange={(event) => {
                setInputPlaceholder(event.target.value);
                if (errors.inputPlaceholder) {
                  setErrors((prev) => ({
                    ...prev,
                    inputPlaceholder: undefined,
                  }));
                }
              }}
              aria-invalid={Boolean(errors.inputPlaceholder)}
            />
            {errors.inputPlaceholder && (
              <p className="text-xs text-destructive">
                {errors.inputPlaceholder}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="create-bot-color">Primary Theme Color</Label>
              <div className="flex items-center gap-2">
                <input
                  id="create-bot-color"
                  type="color"
                  value={isValidHexColor(themeColor) ? themeColor : DEFAULT_THEME_COLOR}
                  onChange={(event) => {
                    setThemeColor(event.target.value);
                    if (errors.themeColor) {
                      setErrors((prev) => ({ ...prev, themeColor: undefined }));
                    }
                  }}
                  className="h-8 w-10 cursor-pointer rounded-md border bg-background p-0.5"
                />
                <Input
                  value={themeColor}
                  onChange={(event) => {
                    setThemeColor(event.target.value);
                    if (errors.themeColor) {
                      setErrors((prev) => ({ ...prev, themeColor: undefined }));
                    }
                  }}
                  aria-label="Theme color hex value"
                  aria-invalid={Boolean(errors.themeColor)}
                  className="font-mono"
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
              {errors.themeColor && (
                <p className="text-xs text-destructive">{errors.themeColor}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="create-bot-status">Initial Status</Label>
              <Select
                value={status}
                onValueChange={(value) => {
                  if (value === "Active" || value === "Draft") {
                    setStatus(value);
                  }
                }}
              >
                <SelectTrigger id="create-bot-status" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create Chatbot</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
