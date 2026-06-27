import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { uploadedReports } from "@/data/adminMockData";
import { FileText } from "lucide-react";

export const Route = createFileRoute("/admin/report-history")({
  head: () => ({ meta: [{ title: "Report History — Admin" }] }),
  component: ReportHistoryPage,
});

function ReportHistoryPage() {
  const sorted = [...uploadedReports].sort((a, b) => (a.uploadedAt < b.uploadedAt ? 1 : -1));
  return (
    <AdminShell title="Report History">
      <div className="card-soft p-6 md:p-8">
        <h3 className="text-xl font-bold">Chronological Report History</h3>
        <p className="text-sm text-muted-foreground">All reports across all patients.</p>
        <ol className="mt-6 relative border-l-2 border-border ml-2">
          {sorted.map((r) => (
            <li key={r.uploadId} className="ml-6 mb-6 last:mb-0">
              <span className="absolute -left-[11px] grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground">
                <FileText className="h-3 w-3" />
              </span>
              <div className="card-soft p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">{r.reportType} · <span className="text-muted-foreground font-normal">{r.patientName} ({r.patientId})</span></p>
                    <p className="text-xs text-muted-foreground mt-0.5 font-mono">{r.fileName}</p>
                    <p className="text-xs text-muted-foreground mt-1">{r.uploadedAt} · {r.processingTime} · {r.uploadedBy}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <StatusBadge status={r.ocrStatus} />
                    <StatusBadge status={r.status} />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </AdminShell>
  );
}
