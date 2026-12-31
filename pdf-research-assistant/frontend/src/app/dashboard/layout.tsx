import { Suspense } from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import { Sidebar } from "@/components/dashboard/sidebar";
import { DocumentsProvider } from "@/features/knowledge-base/context/documents-context";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <Suspense
        fallback={
          <aside className="hidden h-screen w-64 shrink-0 border-r border-sidebar-border bg-sidebar md:sticky md:top-0 md:block" />
        }
      >
        <Sidebar />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <Suspense
          fallback={
            <header className="sticky top-0 z-30 h-16 shrink-0 border-b border-border bg-background" />
          }
        >
          <DashboardHeader />
        </Suspense>
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">
          <DocumentsProvider>{children}</DocumentsProvider>
        </main>
      </div>
    </div>
  );
}
