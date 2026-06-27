import { createFileRoute, Link } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { adminPatients } from "@/data/adminMockData";
import { Search, Eye } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/patients/")({
  head: () => ({ meta: [{ title: "Patients — Admin" }] }),
  component: PatientsPage,
});

function PatientsPage() {
  const [q, setQ] = useState("");
  const filtered = adminPatients.filter(
    (p) =>
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.id.toLowerCase().includes(q.toLowerCase()) ||
      p.email.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <AdminShell title="Patients">
      <div className="card-soft p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">Patient Directory</h3>
            <p className="text-sm text-muted-foreground">{filtered.length} of {adminPatients.length} patients</p>
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, ID, email…"
              className="w-full pl-10 pr-3 py-2 text-sm rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[1000px]">
            <thead>
              <tr className="text-xs font-bold tracking-widest text-muted-foreground border-b border-border">
                <th className="text-left px-2 py-3">PATIENT ID</th>
                <th className="text-left px-2 py-3">NAME</th>
                <th className="text-left px-2 py-3">AGE</th>
                <th className="text-left px-2 py-3">GENDER</th>
                <th className="text-left px-2 py-3">EMAIL</th>
                <th className="text-left px-2 py-3">REGISTERED</th>
                <th className="text-left px-2 py-3">LAST LOGIN</th>
                <th className="text-left px-2 py-3">REPORTS</th>
                <th className="text-left px-2 py-3">STATUS</th>
                <th className="text-right px-2 py-3">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{p.id}</td>
                  <td className="px-2 py-4 text-sm font-semibold">{p.name}</td>
                  <td className="px-2 py-4 text-sm">{p.age}</td>
                  <td className="px-2 py-4 text-sm">{p.gender}</td>
                  <td className="px-2 py-4 text-sm text-muted-foreground">{p.email}</td>
                  <td className="px-2 py-4 text-sm text-muted-foreground">{p.registered}</td>
                  <td className="px-2 py-4 text-sm text-muted-foreground">{p.lastLogin}</td>
                  <td className="px-2 py-4 text-sm font-semibold">{p.totalReports}</td>
                  <td className="px-2 py-4"><StatusBadge status={p.healthStatus} /></td>
                  <td className="px-2 py-4 text-right">
                    <Link
                      to="/admin/patients/$id"
                      params={{ id: p.id }}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-primary hover:bg-accent transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" /> View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
