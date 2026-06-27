import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ocrLogs } from "@/data/adminMockData";

export const Route = createFileRoute("/admin/ocr-logs")({
  head: () => ({ meta: [{ title: "OCR Processing Logs — Admin" }] }),
  component: OcrLogsPage,
});

function OcrLogsPage() {
  return (
    <AdminShell title="OCR Processing Logs">
      <div className="card-soft p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold">OCR Execution History</h3>
            <p className="text-sm text-muted-foreground">Administrator-only view of all OCR jobs.</p>
          </div>
          <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{ocrLogs.length} jobs</div>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="text-xs font-bold tracking-widest text-muted-foreground border-b border-border">
                <th className="text-left px-2 py-3">JOB ID</th>
                <th className="text-left px-2 py-3">UPLOAD TIME</th>
                <th className="text-left px-2 py-3">START</th>
                <th className="text-left px-2 py-3">END</th>
                <th className="text-left px-2 py-3">DURATION</th>
                <th className="text-left px-2 py-3">CONFIDENCE</th>
                <th className="text-left px-2 py-3">PARSER</th>
                <th className="text-left px-2 py-3">PARAMS</th>
                <th className="text-left px-2 py-3">STATUS</th>
                <th className="text-left px-2 py-3">ERROR</th>
              </tr>
            </thead>
            <tbody>
              {ocrLogs.map((j) => (
                <tr key={j.jobId} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{j.jobId}</td>
                  <td className="px-2 py-4 text-sm">{j.uploadTime}</td>
                  <td className="px-2 py-4 text-sm">{j.startTime}</td>
                  <td className="px-2 py-4 text-sm">{j.endTime}</td>
                  <td className="px-2 py-4 text-sm font-semibold">{j.duration}</td>
                  <td className="px-2 py-4 text-sm">
                    {j.confidence > 0 ? (
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-20 rounded-full bg-muted overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${j.confidence}%` }} />
                        </div>
                        <span className="text-xs font-semibold">{j.confidence}%</span>
                      </div>
                    ) : "—"}
                  </td>
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{j.parser}</td>
                  <td className="px-2 py-4 text-sm">{j.parameters}</td>
                  <td className="px-2 py-4"><StatusBadge status={j.status} /></td>
                  <td className="px-2 py-4 text-sm text-destructive">{j.error ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
