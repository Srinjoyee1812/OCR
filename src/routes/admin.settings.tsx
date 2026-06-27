import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { useState } from "react";

export const Route = createFileRoute("/admin/settings")({
  head: () => ({ meta: [{ title: "System Settings — Admin" }] }),
  component: AdminSettings,
});

function Toggle({ label, desc, defaultOn = true }: { label: string; desc: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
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

function AdminSettings() {
  return (
    <AdminShell title="System Settings">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-soft p-8">
          <h2 className="text-xl font-bold">OCR Engine</h2>
          <div className="mt-2 divide-y divide-border">
            <Toggle label="Auto-process new uploads" desc="Run OCR immediately after upload." />
            <Toggle label="Retry failed jobs" desc="Up to 3 attempts with backoff." />
            <Toggle label="Strict confidence threshold" desc="Flag jobs below 90% confidence." defaultOn={false} />
          </div>
        </div>
        <div className="card-soft p-8">
          <h2 className="text-xl font-bold">Notifications</h2>
          <div className="mt-2 divide-y divide-border">
            <Toggle label="Daily report digest" desc="Email summary at 8:00 AM." />
            <Toggle label="Failed OCR alerts" desc="Notify admins immediately." />
            <Toggle label="Weekly performance summary" desc="Throughput & success rate." defaultOn={false} />
          </div>
        </div>
        <div className="card-soft p-8 lg:col-span-2">
          <h2 className="text-xl font-bold">Security</h2>
          <div className="mt-2 divide-y divide-border">
            <Toggle label="Require 2FA for admins" desc="Enforce TOTP for the admin role." />
            <Toggle label="Session inactivity logout" desc="Auto-logout after 30 minutes idle." />
            <Toggle label="Audit IP allowlist" desc="Restrict admin access to known IP ranges." defaultOn={false} />
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
