export type ChatbotStatus = "Active" | "Draft";

export interface Chatbot {
  id: string;
  name: string;
  websiteId: string;
  welcomeMessage: string;
  inputPlaceholder: string;
  themeColor: string;
  status: ChatbotStatus;
  documentsCount: number;
  createdAt: string;
}

export interface ChatbotFormValues {
  name: string;
  websiteId: string;
  welcomeMessage: string;
  inputPlaceholder: string;
  themeColor: string;
  status: ChatbotStatus;
}

export interface ChatbotDocument {
  id: string;
  name: string;
  pages: number;
  size: string;
  status: "Indexed" | "Processing";
  uploadedAt: string;
}
