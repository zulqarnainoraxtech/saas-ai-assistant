import {
  INITIAL_CHATBOTS,
  getWebsiteName,
} from "@/features/chatbots/services/mock-chatbots";
import type { KnowledgeDocument } from "@/features/knowledge-base/types/document";

export const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const INITIAL_DOCUMENTS: KnowledgeDocument[] = [
  {
    id: "doc-101",
    filename: "enterprise-sla-2026.pdf",
    chatbotId: "bot-1",
    sizeBytes: 2_516_582,
    pages: 24,
    uploadedAt: "2026-12-28",
    status: "Indexed",
  },
  {
    id: "doc-102",
    filename: "billing-faq.pdf",
    chatbotId: "bot-1",
    sizeBytes: 839_680,
    pages: 10,
    uploadedAt: "2026-12-21",
    status: "Indexed",
  },
  {
    id: "doc-201",
    filename: "rest-api-v2-reference.pdf",
    chatbotId: "bot-2",
    sizeBytes: 5_347_738,
    pages: 64,
    uploadedAt: "2026-12-29",
    status: "Indexed",
  },
  {
    id: "doc-301",
    filename: "shipping-policy-global.pdf",
    chatbotId: "bot-3",
    sizeBytes: 1_153_434,
    pages: 12,
    uploadedAt: "2026-12-27",
    status: "Indexed",
  },
  {
    id: "doc-401",
    filename: "warranty-returns-handbook.pdf",
    chatbotId: "bot-4",
    sizeBytes: 1_945_600,
    pages: 19,
    uploadedAt: "2026-12-30",
    status: "Pending",
  },
  {
    id: "doc-501",
    filename: "api-quickstart-guide.pdf",
    chatbotId: "bot-5",
    sizeBytes: 5_033_165,
    pages: 48,
    uploadedAt: "2026-12-30",
    status: "Processing",
  },
  {
    id: "doc-601",
    filename: "clinical-study-protocol.pdf",
    chatbotId: "bot-6",
    sizeBytes: 3_355_443,
    pages: 36,
    uploadedAt: "2026-12-24",
    status: "Failed",
  },
];

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function getChatbotInfo(chatbotId: string) {
  const chatbot = INITIAL_CHATBOTS.find((item) => item.id === chatbotId);
  return {
    chatbotName: chatbot?.name ?? "Unknown chatbot",
    websiteId: chatbot?.websiteId ?? "",
    websiteName: chatbot ? getWebsiteName(chatbot.websiteId) : "Unknown website",
  };
}
