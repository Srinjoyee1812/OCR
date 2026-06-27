import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { TrendsChart } from "@/components/TrendsChart";
import { reports } from "@/data/mockData";
import { Clock } from "lucide-react";

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "History — HemaCare" }] }),
  component: HistoryPage,
});

function HistoryPage() {
  return (
    <AppShell title="History">
      <TrendsChart />
      <div className="mt-10 card-soft p-6 md:p-8">
        <h3 className="text-xl font-bold">Timeline</h3>
        <ol className="mt-6 relative border-l-2 border-border ml-2">
          {reports.map((r) => (
            <li key={r.id} className="ml-6 mb-8 last:mb-0">
              <span className="absolute -left-[11px] grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground">
                <Clock className="h-3 w-3" />
              </span>
              <p className="text-sm font-semibold">{r.type}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{r.date} · {r.status}</p>
            </li>
          ))}
        </ol>
      </div>
    </AppShell>
  );
}
