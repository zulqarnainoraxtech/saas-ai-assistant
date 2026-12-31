import {
  BookOpen,
  Bot,
  FileText,
  Globe,
  MessageSquare,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const OVERVIEW_STATS = [
  {
    title: "Total Websites",
    value: 4,
    description: "+1 added this month",
    icon: Globe,
  },
  {
    title: "Total Chatbots",
    value: 7,
    description: "6 active, 1 draft",
    icon: Bot,
  },
  {
    title: "Total Documents",
    value: 28,
    description: "1,240 indexed pages",
    icon: BookOpen,
  },
  {
    title: "Total Conversations",
    value: "1,482",
    description: "+18.4% from last 30 days",
    icon: MessageSquare,
  },
];

const RECENT_ACTIVITY = [
  {
    id: "act-1",
    chatbot: "Support Assistant",
    website: "acme-docs.com",
    summary: "Answered question about Enterprise SLA response times",
    status: "Answered" as const,
    time: "4 min ago",
  },
  {
    id: "act-2",
    chatbot: "Product Guide Bot",
    website: "shopnova.io",
    summary: "Answered question about international shipping rates",
    status: "Answered" as const,
    time: "19 min ago",
  },
  {
    id: "act-3",
    chatbot: "Onboarding Helper",
    website: "finledger.app",
    summary: "No matching context found for custom SSO certificate query",
    status: "Needs Review" as const,
    time: "42 min ago",
  },
  {
    id: "act-4",
    chatbot: "Research Desk Bot",
    website: "mednotes.org",
    summary: "Summarized clinical trial exclusion criteria from PDF",
    status: "Answered" as const,
    time: "1 hr ago",
  },
];

const RECENT_DOCUMENTS = [
  {
    id: "doc-1",
    name: "enterprise-sla-2026.pdf",
    website: "acme-docs.com",
    pages: 24,
    size: "2.4 MB",
    status: "Indexed" as const,
    uploadedAt: "2 hrs ago",
  },
  {
    id: "doc-2",
    name: "shipping-policy-global.pdf",
    website: "shopnova.io",
    pages: 12,
    size: "1.1 MB",
    status: "Indexed" as const,
    uploadedAt: "Yesterday",
  },
  {
    id: "doc-3",
    name: "api-quickstart-guide.pdf",
    website: "finledger.app",
    pages: 48,
    size: "4.8 MB",
    status: "Processing" as const,
    uploadedAt: "Yesterday",
  },
  {
    id: "doc-4",
    name: "clinical-study-summary.pdf",
    website: "mednotes.org",
    pages: 36,
    size: "3.2 MB",
    status: "Indexed" as const,
    uploadedAt: "3 days ago",
  },
];

export default function DashboardOverviewPage() {
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-1">
        <h2 className="text-2xl font-semibold tracking-tight">
          Welcome back, Zulqarnain
        </h2>
        <p className="text-sm text-muted-foreground">
          Monitor your websites, AI chatbots, uploaded PDF knowledge bases, and
          conversation activity across your workspace.
        </p>
      </section>

      <section
        aria-label="Key metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {OVERVIEW_STATS.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
          />
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Chatbot Activity</CardTitle>
            <CardDescription>
              Latest conversations handled by your embedded assistants.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-0">
            {RECENT_ACTIVITY.map((item, index) => (
              <div key={item.id}>
                <div className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                      <Bot className="size-4" />
                    </div>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="truncate text-sm font-medium">
                          {item.chatbot}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {item.website}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Badge
                      variant={
                        item.status === "Answered" ? "secondary" : "outline"
                      }
                    >
                      {item.status}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {item.time}
                    </span>
                  </div>
                </div>
                {index < RECENT_ACTIVITY.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recently Uploaded Documents</CardTitle>
            <CardDescription>
              PDF files recently added to your chatbot knowledge bases.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-0">
            {RECENT_DOCUMENTS.map((doc, index) => (
              <div key={doc.id}>
                <div className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                      <FileText className="size-4" />
                    </div>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate text-sm font-medium">
                        {doc.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {doc.website} · {doc.pages} pages · {doc.size}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Badge
                      variant={
                        doc.status === "Indexed" ? "secondary" : "outline"
                      }
                    >
                      {doc.status}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {doc.uploadedAt}
                    </span>
                  </div>
                </div>
                {index < RECENT_DOCUMENTS.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
