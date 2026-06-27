import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { useState } from "react";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — HemaCare" }] }),
  component: SettingsPage,
});

function Toggle({ label, desc }: { label: string; desc: string }) {
  const [on, setOn] = useState(true);
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="font-semibold text-sm">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
      </div>
      <button
        onClick={() => setOn(!on)}
        className={`relative shrink-0 h-6 w-11 rounded-full transition-colors ${on ? "bg-primary" : "bg-muted"}`}
        aria-pressed={on}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}

function SettingsPage() {
  return (
    <AppShell title="Settings">
      <div className="card-soft p-8 max-w-2xl">
        <h2 className="text-xl font-bold">Notifications</h2>
        <div className="mt-2 divide-y divide-border">
          <Toggle label="Email Reports" desc="Receive each finalized report by email." />
          <Toggle label="Health Reminders" desc="Get reminders for upcoming check-ups." />
          <Toggle label="AI Insights" desc="Allow our AI to surface relevant tips." />
        </div>
      </div>
    </AppShell>
  );
}
