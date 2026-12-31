import type {
  Website,
  WebsiteChatbot,
} from "@/features/websites/types/website";

export const INITIAL_WEBSITES: Website[] = [
  {
    id: "site-acme-docs",
    name: "Acme Docs",
    url: "https://acme-docs.com",
    chatbotsCount: 2,
    status: "Active",
    createdAt: "2026-10-12",
  },
  {
    id: "site-shopnova",
    name: "ShopNova Store",
    url: "https://shopnova.io",
    chatbotsCount: 2,
    status: "Active",
    createdAt: "2026-11-03",
  },
  {
    id: "site-finledger",
    name: "FinLedger App",
    url: "https://finledger.app",
    chatbotsCount: 2,
    status: "Active",
    createdAt: "2026-11-28",
  },
  {
    id: "site-mednotes",
    name: "MedNotes Portal",
    url: "https://mednotes.org",
    chatbotsCount: 1,
    status: "Inactive",
    createdAt: "2026-12-14",
  },
];

export const MOCK_WEBSITE_CHATBOTS: Record<string, WebsiteChatbot[]> = {
  "site-acme-docs": [
    {
      id: "bot-1",
      websiteId: "site-acme-docs",
      name: "Support Assistant",
      description: "Answers customer questions from SLA and help center PDFs.",
      documentsCount: 6,
      conversationsCount: 612,
      status: "Active",
      updatedAt: "2 hrs ago",
    },
    {
      id: "bot-2",
      websiteId: "site-acme-docs",
      name: "API Reference Helper",
      description: "Guides developers through authentication and REST endpoints.",
      documentsCount: 4,
      conversationsCount: 284,
      status: "Active",
      updatedAt: "Yesterday",
    },
  ],
  "site-shopnova": [
    {
      id: "bot-3",
      websiteId: "site-shopnova",
      name: "Product Guide Bot",
      description: "Helps shoppers compare product specs and shipping policies.",
      documentsCount: 5,
      conversationsCount: 340,
      status: "Active",
      updatedAt: "1 hr ago",
    },
    {
      id: "bot-4",
      websiteId: "site-shopnova",
      name: "Returns Concierge",
      description: "Walks buyers through warranty claims and return windows.",
      documentsCount: 2,
      conversationsCount: 95,
      status: "Draft",
      updatedAt: "3 days ago",
    },
  ],
  "site-finledger": [
    {
      id: "bot-5",
      websiteId: "site-finledger",
      name: "Onboarding Helper",
      description: "Assists new finance teams with workspace and SSO setup.",
      documentsCount: 5,
      conversationsCount: 112,
      status: "Active",
      updatedAt: "42 min ago",
    },
    {
      id: "bot-6",
      websiteId: "site-finledger",
      name: "Compliance Q&A",
      description: "Responds to security questionnaires using SOC2 PDFs.",
      documentsCount: 3,
      conversationsCount: 27,
      status: "Active",
      updatedAt: "2 days ago",
    },
  ],
  "site-mednotes": [
    {
      id: "bot-7",
      websiteId: "site-mednotes",
      name: "Research Desk Bot",
      description: "Summarizes clinical study protocols and exclusion criteria.",
      documentsCount: 3,
      conversationsCount: 12,
      status: "Draft",
      updatedAt: "5 days ago",
    },
  ],
};

export function validateWebsiteUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return "Website URL is required.";
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "URL must start with http:// or https://.";
    }
    if (!parsed.hostname || !parsed.hostname.includes(".")) {
      return "Please enter a valid domain name (e.g. https://example.com).";
    }
    return null;
  } catch {
    return "Please enter a valid URL (e.g. https://example.com).";
  }
}

export function formatWebsiteDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return dateString;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
