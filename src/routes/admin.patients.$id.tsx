import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { adminPatients, patientTimeline } from "@/data/adminMockData";
import { ArrowLeft, FileText, Download, Eye, Activity } from "lucide-react";

export const Route = createFileRoute("/admin/patients/$id")({
  head: () => ({ meta: [{ title: "Patient Profile — Admin" }] }),
  component: PatientProfile,
  notFoundComponent: () => (
    <AdminShell title="Patient">
      <p className="text-sm text-muted-foreground">Patient not found.</p>
    </AdminShell>
  ),
});

function PatientProfile() {
  const { id } = Route.useParams();
  const patient = adminPatients.find((p) => p.id === id);
  if (!patient) throw notFound();
  const timeline = patientTimeline(patient.id);
  const successCount = timeline.filter((t) => t.ocrStatus === "Success").length;
  const successRate = timeline.length ? ((successCount / timeline.length) * 100).toFixed(1) : "0";

  return (
    <AdminShell title={`Patient · ${patient.name}`}>
      <Link to="/admin/patients" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
        <ArrowLeft className="h-4 w-4" /> Back to patients
      </Link>

      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        <div className="card-soft p-6 lg:col-span-1">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl gradient-brand grid place-items-center text-white text-xl font-bold">
              {patient.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <h2 className="text-lg font-bold">{patient.name}</h2>
              <p className="text-xs text-muted-foreground font-mono">{patient.id}</p>
            </div>
          </div>
          <dl className="mt-6 divide-y divide-border text-sm">
            {[
              ["Age", String(patient.age)],
              ["Gender", patient.gender],
              ["Email", patient.email],
              ["Registered", patient.registered],
              ["Last Login", patient.lastLogin],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-2 py-3">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-semibold text-right truncate">{v}</dd>
              </div>
            ))}
            <div className="grid grid-cols-2 py-3">
              <dt className="text-muted-foreground">Status</dt>
              <dd className="text-right"><StatusBadge status={patient.healthStatus} /></dd>
            </div>
          </dl>
        </div>

        <div className="card-soft p-6 lg:col-span-2">
          <h3 className="text-lg font-bold">Report Statistics</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total", value: timeline.length, icon: FileText },
              { label: "Latest", value: timeline[0]?.uploadedAt.split(",")[0] ?? "—", icon: Activity },
              { label: "OCR Success", value: `${successRate}%`, icon: Activity },
              { label: "Types", value: new Set(timeline.map((t) => t.reportType)).size, icon: FileText },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-accent/40 p-4">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{s.label}</p>
                <p className="mt-1.5 text-xl font-bold">{s.value}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-8 text-lg font-bold">Upload Timeline</h3>
          <ol className="mt-5 relative border-l-2 border-border ml-2">
            {timeline.map((r) => (
              <li key={r.uploadId} className="ml-6 mb-6 last:mb-0">
                <span className="absolute -left-[11px] grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground">
                  <FileText className="h-3 w-3" />
                </span>
                <div className="card-soft p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{r.reportType}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 font-mono">{r.fileName}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {r.uploadedAt} · {r.processingTime} · by {r.uploadedBy}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <StatusBadge status={r.ocrStatus} />
                      {r.pdfGenerated && <span className="text-[10px] font-bold tracking-wider text-success-foreground bg-success/20 px-2 py-0.5 rounded-full">PDF READY</span>}
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {[
                      { label: "View Original", icon: Eye },
                      { label: "Extracted Data", icon: FileText },
                      { label: "Summary", icon: Activity },
                      { label: "PDF", icon: Download },
                      { label: "Logs", icon: Activity },
                    ].map((a) => (
                      <button key={a.label} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-xs font-semibold text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
                        <a.icon className="h-3 w-3" /> {a.label}
                      </button>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AdminShell>
  );
}
