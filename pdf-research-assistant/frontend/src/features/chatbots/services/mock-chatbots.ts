import { INITIAL_WEBSITES } from "@/features/websites/services/mock-websites";
import type {
  Chatbot,
  ChatbotDocument,
} from "@/features/chatbots/types/chatbot";

export const DEFAULT_THEME_COLOR = "#18181b";

export const THEME_COLOR_PRESETS = [
  "#18181b",
  "#2563eb",
  "#0f766e",
  "#7c3aed",
  "#e11d48",
];

export const INITIAL_CHATBOTS: Chatbot[] = [
  {
    id: "bot-1",
    name: "Support Assistant",
    websiteId: "site-acme-docs",
    welcomeMessage: "Hi! Ask me anything about Acme Docs, SLAs, or billing.",
    inputPlaceholder: "Ask a support question...",
    themeColor: "#18181b",
    status: "Active",
    documentsCount: 6,
    createdAt: "2026-10-15",
  },
  {
    id: "bot-2",
    name: "API Reference Helper",
    websiteId: "site-acme-docs",
    welcomeMessage: "Need help with our REST API or authentication?",
    inputPlaceholder: "Search endpoints or auth docs...",
    themeColor: "#2563eb",
    status: "Active",
    documentsCount: 4,
    createdAt: "2026-10-22",
  },
  {
    id: "bot-3",
    name: "Product Guide Bot",
    websiteId: "site-shopnova",
    welcomeMessage: "Welcome to ShopNova! How can I help you compare products?",
    inputPlaceholder: "Ask about specs or shipping...",
    themeColor: "#0f766e",
    status: "Active",
    documentsCount: 5,
    createdAt: "2026-11-05",
  },
  {
    id: "bot-4",
    name: "Returns Concierge",
    websiteId: "site-shopnova",
    welcomeMessage: "Have a question about warranties or returns?",
    inputPlaceholder: "Type your returns question...",
    themeColor: "#7c3aed",
    status: "Draft",
    documentsCount: 2,
    createdAt: "2026-11-18",
  },
  {
    id: "bot-5",
    name: "Onboarding Helper",
    websiteId: "site-finledger",
    welcomeMessage: "Welcome to FinLedger! I can guide you through setup.",
    inputPlaceholder: "Ask about SSO or workspace setup...",
    themeColor: "#2563eb",
    status: "Active",
    documentsCount: 5,
    createdAt: "2026-12-01",
  },
  {
    id: "bot-6",
    name: "Research Desk Bot",
    websiteId: "site-mednotes",
    welcomeMessage: "Ask questions across our uploaded clinical PDFs.",
    inputPlaceholder: "Ask about study protocols...",
    themeColor: "#e11d48",
    status: "Draft",
    documentsCount: 3,
    createdAt: "2026-12-16",
  },
];

export const MOCK_CHATBOT_DOCUMENTS: Record<string, ChatbotDocument[]> = {
  "bot-1": [
    {
      id: "doc-101",
      name: "enterprise-sla-2026.pdf",
      pages: 24,
      size: "2.4 MB",
      status: "Indexed",
      uploadedAt: "2 hrs ago",
    },
    {
      id: "doc-102",
      name: "billing-faq.pdf",
      pages: 10,
      size: "820 KB",
      status: "Indexed",
      uploadedAt: "3 days ago",
    },
  ],
  "bot-2": [
    {
      id: "doc-201",
      name: "rest-api-v2-reference.pdf",
      pages: 64,
      size: "5.1 MB",
      status: "Indexed",
      uploadedAt: "Yesterday",
    },
  ],
  "bot-3": [
    {
      id: "doc-301",
      name: "shipping-policy-global.pdf",
      pages: 12,
      size: "1.1 MB",
      status: "Indexed",
      uploadedAt: "Yesterday",
    },
  ],
  "bot-5": [
    {
      id: "doc-501",
      name: "api-quickstart-guide.pdf",
      pages: 48,
      size: "4.8 MB",
      status: "Processing",
      uploadedAt: "Yesterday",
    },
  ],
};

export function getWebsiteName(websiteId: string): string {
  return (
    INITIAL_WEBSITES.find((website) => website.id === websiteId)?.name ??
    "Unknown website"
  );
}

export function buildEmbedSnippet(chatbotId: string): string {
  return `<script>
  window.AIChatConfig = {
    chatbotId: "${chatbotId}"
  };
</script>
<script
  src="https://yourdomain.com/widget.js"
  async
></script>`;
}

export function isValidHexColor(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value.trim());
}
