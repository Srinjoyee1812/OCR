import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { patient } from "@/data/mockData";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — HemaCare" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const rows = [
    ["Full Name", patient.name],
    ["Age", String(patient.age)],
    ["Gender", patient.gender],
    ["Blood Group", patient.bloodGroup],
    ["Patient ID", patient.patientId],
    ["Email", "alex.rivers@hemacare.app"],
  ] as const;

  return (
    <AppShell title="Profile">
      <div className="card-soft p-8 max-w-3xl">
        <div className="flex items-center gap-5">
          <div className="h-20 w-20 rounded-2xl gradient-brand grid place-items-center text-white text-2xl font-bold">AR</div>
          <div>
            <h2 className="text-2xl font-bold">{patient.name}</h2>
            <p className="text-sm text-muted-foreground">Patient · {patient.patientId}</p>
          </div>
        </div>
        <dl className="mt-8 divide-y divide-border">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-2 py-3 text-sm">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-semibold text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </AppShell>
  );
}
