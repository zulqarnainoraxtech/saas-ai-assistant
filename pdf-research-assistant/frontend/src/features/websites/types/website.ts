export type WebsiteStatus = "Active" | "Inactive";

export interface Website {
  id: string;
  name: string;
  url: string;
  chatbotsCount: number;
  status: WebsiteStatus;
  createdAt: string;
}

export interface WebsiteFormValues {
  name: string;
  url: string;
}

export interface WebsiteChatbot {
  id: string;
  websiteId: string;
  name: string;
  description: string;
  documentsCount: number;
  conversationsCount: number;
  status: "Active" | "Draft";
  updatedAt: string;
}
