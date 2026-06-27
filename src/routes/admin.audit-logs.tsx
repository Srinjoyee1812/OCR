import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { auditLogs } from "@/data/adminMockData";

export const Route = createFileRoute("/admin/audit-logs")({
  head: () => ({ meta: [{ title: "Audit Logs — Admin" }] }),
  component: AuditLogsPage,
});

function AuditLogsPage() {
  return (
    <AdminShell title="Audit Logs">
      <div className="card-soft p-6 md:p-8">
        <h3 className="text-xl font-bold">System Audit Trail</h3>
        <p className="text-sm text-muted-foreground">Immutable log of every important event.</p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="text-xs font-bold tracking-widest text-muted-foreground border-b border-border">
                <th className="text-left px-2 py-3">TIMESTAMP</th>
                <th className="text-left px-2 py-3">USER</th>
                <th className="text-left px-2 py-3">ROLE</th>
                <th className="text-left px-2 py-3">ACTION</th>
                <th className="text-left px-2 py-3">PATIENT</th>
                <th className="text-left px-2 py-3">REPORT</th>
                <th className="text-left px-2 py-3">IP</th>
                <th className="text-left px-2 py-3">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((a) => (
                <tr key={a.id} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="px-2 py-4 text-sm text-muted-foreground">{a.timestamp}</td>
                  <td className="px-2 py-4 text-sm font-medium truncate max-w-[200px]">{a.user}</td>
                  <td className="px-2 py-4 text-sm">{a.role}</td>
                  <td className="px-2 py-4 text-sm font-semibold">{a.action}</td>
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{a.patientId ?? "—"}</td>
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{a.reportId ?? "—"}</td>
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{a.ipAddress}</td>
                  <td className="px-2 py-4"><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
