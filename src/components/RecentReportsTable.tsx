import { useState } from "react";
import { Eye, Download, Share2, Microscope, Droplet, FileText } from "lucide-react";
import type { ReportRow } from "@/data/mockData";

const filters = ["All Reports", "CBC Only"] as const;

const iconForType = (type: string) => {
  if (type.toLowerCase().includes("metabolic")) return Microscope;
  if (type.toLowerCase().includes("lipid")) return Droplet;
  return FileText;
};

interface RecentReportsTableProps {
  reports: ReportRow[];
}

export function RecentReportsTable({ reports }: RecentReportsTableProps) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All Reports");

  const visible = filter === "CBC Only" ? reports.filter((r) => r.category === "CBC") : reports;

  return (
    <div className="card-soft p-6 md:p-8">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
        <h3 className="text-xl font-bold truncate">Recent Reports</h3>
        <div className="flex rounded-xl bg-muted p-1 shrink-0">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                filter === f ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-x-auto -mx-2">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="text-xs font-bold tracking-widest text-muted-foreground border-b border-border">
              <th className="text-left px-2 py-3">DATE</th>
              <th className="text-left px-2 py-3">REPORT TYPE</th>
              <th className="text-left px-2 py-3">STATUS</th>
              <th className="text-right px-2 py-3">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => {
              const Icon = iconForType(r.type);
              return (
                <tr key={r.id} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="px-2 py-5 text-sm font-medium">{r.date}</td>
                  <td className="px-2 py-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-12 place-items-center rounded-lg bg-success/15 text-success-foreground">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium">{r.type}</span>
                    </div>
                  </td>
                  <td className="px-2 py-5">
                    <span className="rounded-full bg-success/20 text-success-foreground px-2.5 py-0.5 text-[10px] font-bold tracking-wider">
                      {r.status}
                    </span>
                  </td>
                  <td className="px-2 py-5">
                    <div className="flex items-center justify-end gap-1">
                      <button className="grid h-9 w-9 place-items-center rounded-lg text-primary hover:bg-accent transition-colors" aria-label="View"><Eye className="h-4 w-4" /></button>
                      <button className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-accent transition-colors" aria-label="Download"><Download className="h-4 w-4" /></button>
                      <button className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-accent transition-colors" aria-label="Share"><Share2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr><td colSpan={4} className="text-center py-12 text-sm text-muted-foreground">No reports found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
