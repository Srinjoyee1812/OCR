import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { RecentReportsTable } from "@/components/RecentReportsTable";
import { reports } from "@/data/mockData";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports — HemaCare" }] }),
  component: () => (
    <AppShell title="All Reports">
      <RecentReportsTable reports={reports} />
    </AppShell>
  ),
});
