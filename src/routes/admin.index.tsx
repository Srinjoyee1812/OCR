import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatCard } from "@/components/admin/StatCard";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Users, FileText, Activity, CheckCircle2, Clock, AlertTriangle, Timer, FileStack } from "lucide-react";
import { adminStats, uploadedReports, uploadTrends, reportTypeDistribution } from "@/data/adminMockData";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from "recharts";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard — HemaCare" }] }),
  component: AdminDashboard,
});

function AdminDashboard() {
  return (
    <AdminShell title="Admin Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Patients" value={adminStats.totalPatients.toLocaleString()} icon={Users} tone="primary" trend="+24 this week" />
        <StatCard label="Total Reports" value={adminStats.totalReports.toLocaleString()} icon={FileStack} tone="primary" trend="+182 this week" />
        <StatCard label="Processed Today" value={adminStats.processedToday} icon={Activity} tone="success" trend="Live count" />
        <StatCard label="OCR Success Rate" value={`${adminStats.ocrSuccessRate}%`} icon={CheckCircle2} tone="success" trend="Last 30 days" />
        <StatCard label="Pending Reports" value={adminStats.pendingReports} icon={Clock} tone="warning" />
        <StatCard label="Failed OCR Jobs" value={adminStats.failedOcrJobs} icon={AlertTriangle} tone="destructive" />
        <StatCard label="Avg Processing" value={adminStats.avgProcessingTime} icon={Timer} tone="primary" />
        <StatCard label="Reports / Patient" value={(adminStats.totalReports / adminStats.totalPatients).toFixed(1)} icon={FileText} tone="primary" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card-soft p-6 md:p-8 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold">Upload Trends</h3>
              <p className="text-sm text-muted-foreground">Daily uploads this week</p>
            </div>
          </div>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={uploadTrends}>
                <defs>
                  <linearGradient id="adminFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="uploads" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#adminFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-soft p-6 md:p-8">
          <h3 className="text-xl font-bold">Report Types</h3>
          <p className="text-sm text-muted-foreground">Distribution (%)</p>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportTypeDistribution} layout="vertical" margin={{ left: 8 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="type" type="category" stroke="var(--color-muted-foreground)" fontSize={12} width={70} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                  {reportTypeDistribution.map((_, i) => (
                    <Cell key={i} fill="var(--color-primary)" fillOpacity={1 - i * 0.15} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 card-soft p-6 md:p-8">
        <h3 className="text-xl font-bold">Recent Upload Activity</h3>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="text-xs font-bold tracking-widest text-muted-foreground border-b border-border">
                <th className="text-left px-2 py-3">UPLOAD ID</th>
                <th className="text-left px-2 py-3">PATIENT</th>
                <th className="text-left px-2 py-3">REPORT</th>
                <th className="text-left px-2 py-3">UPLOADED AT</th>
                <th className="text-left px-2 py-3">OCR</th>
                <th className="text-left px-2 py-3">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {uploadedReports.slice(0, 6).map((r) => (
                <tr key={r.uploadId} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{r.uploadId}</td>
                  <td className="px-2 py-4 text-sm font-medium">{r.patientName}</td>
                  <td className="px-2 py-4 text-sm">{r.reportType}</td>
                  <td className="px-2 py-4 text-sm text-muted-foreground">{r.uploadedAt}</td>
                  <td className="px-2 py-4"><StatusBadge status={r.ocrStatus} /></td>
                  <td className="px-2 py-4"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
