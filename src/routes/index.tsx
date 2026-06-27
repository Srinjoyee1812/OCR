import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { WelcomeCard } from "@/components/WelcomeCard";
import { HealthStatusCard } from "@/components/HealthStatusCard";
import { UploadCard } from "@/components/UploadCard";
import { HealthSummaryCard } from "@/components/HealthSummaryCard";
import { UpcomingActionsCard } from "@/components/UpcomingActionsCard";
import { BloodMetricCard } from "@/components/BloodMetricCard";
import { TrendsChart } from "@/components/TrendsChart";
import { RecentReportsTable } from "@/components/RecentReportsTable";
import { ArrowRight } from "lucide-react";
import { patient, healthStatus, aiSummary, upcomingActions, bloodMetrics, reports } from "@/data/mockData";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Dashboard — HemaCare" }] }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <AppShell title="Dashboard Overview">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><WelcomeCard patient={patient} /></div>
        <HealthStatusCard {...healthStatus} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <UploadCard />
        <div className="lg:col-span-2"><HealthSummaryCard summary={aiSummary} /></div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <UpcomingActionsCard actions={upcomingActions} />
        <div className="lg:col-span-2 card-soft p-6 md:p-8">
          <p className="text-xs font-bold tracking-widest text-muted-foreground">QUICK TIP</p>
          <p className="mt-3 text-foreground leading-relaxed">
            Consistent monthly check-ins help our AI build a more accurate picture of your health. Keep uploading your reports for richer insights and earlier detection.
          </p>
        </div>
      </div>

      <section className="mt-10">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 sm:flex sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold truncate">Latest Blood Metrics</h2>
            <p className="mt-1 text-sm text-muted-foreground">Reported on Oct 24, 2023</p>
          </div>
          <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
            Full Detailed Report <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {bloodMetrics.map((m) => <BloodMetricCard key={m.key} metric={m} />)}
        </div>
      </section>

      <section className="mt-10"><TrendsChart /></section>
      <section className="mt-10"><RecentReportsTable reports={reports} /></section>
    </AppShell>
  );
}
