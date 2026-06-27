import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { uploadedReports } from "@/data/adminMockData";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export const Route = createFileRoute("/admin/reports")({
  head: () => ({ meta: [{ title: "Uploaded Reports — Admin" }] }),
  component: ReportsPage,
});

const reportTypes = ["All", "CBC", "Lipid Profile", "Metabolic Panel", "ECG", "X-Ray"] as const;
const ocrStatuses = ["All", "Success", "Pending", "Failed"] as const;

function ReportsPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<(typeof reportTypes)[number]>("All");
  const [ocr, setOcr] = useState<(typeof ocrStatuses)[number]>("All");

  const filtered = useMemo(
    () =>
      uploadedReports.filter(
        (r) =>
          (type === "All" || r.reportType === type) &&
          (ocr === "All" || r.ocrStatus === ocr) &&
          (q === "" ||
            r.patientName.toLowerCase().includes(q.toLowerCase()) ||
            r.patientId.toLowerCase().includes(q.toLowerCase()) ||
            r.uploadId.toLowerCase().includes(q.toLowerCase()))
      ),
    [q, type, ocr]
  );

  return (
    <AdminShell title="Uploaded Reports">
      <div className="card-soft p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">All Reports</h3>
            <p className="text-sm text-muted-foreground">{filtered.length} results</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search…"
                className="pl-10 pr-3 py-2 text-sm rounded-xl border border-input bg-background w-56 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
            <select value={type} onChange={(e) => setType(e.target.value as typeof type)} className="px-3 py-2 text-sm rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/40">
              {reportTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
            <select value={ocr} onChange={(e) => setOcr(e.target.value as typeof ocr)} className="px-3 py-2 text-sm rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/40">
              {ocrStatuses.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="text-xs font-bold tracking-widest text-muted-foreground border-b border-border">
                <th className="text-left px-2 py-3">UPLOAD ID</th>
                <th className="text-left px-2 py-3">PATIENT</th>
                <th className="text-left px-2 py-3">PATIENT ID</th>
                <th className="text-left px-2 py-3">REPORT TYPE</th>
                <th className="text-left px-2 py-3">FILE</th>
                <th className="text-left px-2 py-3">UPLOADED</th>
                <th className="text-left px-2 py-3">OCR</th>
                <th className="text-left px-2 py-3">DURATION</th>
                <th className="text-left px-2 py-3">SUMMARY</th>
                <th className="text-left px-2 py-3">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.uploadId} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{r.uploadId}</td>
                  <td className="px-2 py-4 text-sm font-semibold">{r.patientName}</td>
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{r.patientId}</td>
                  <td className="px-2 py-4 text-sm">{r.reportType}</td>
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground truncate max-w-[180px]">{r.fileName}</td>
                  <td className="px-2 py-4 text-sm text-muted-foreground">{r.uploadedAt}</td>
                  <td className="px-2 py-4"><StatusBadge status={r.ocrStatus} /></td>
                  <td className="px-2 py-4 text-sm">{r.processingTime}</td>
                  <td className="px-2 py-4"><StatusBadge status={r.summaryGenerated ? "Completed" : "Pending"} /></td>
                  <td className="px-2 py-4"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={10} className="text-center py-12 text-sm text-muted-foreground">No reports match the filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
