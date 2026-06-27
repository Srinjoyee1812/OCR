import type { Patient } from "@/data/mockData";

interface WelcomeCardProps {
  patient: Patient;
}

export function WelcomeCard({ patient }: WelcomeCardProps) {
  const stats = [
    { label: "AGE / GENDER", value: `${patient.age} / ${patient.gender}` },
    { label: "BLOOD GROUP", value: patient.bloodGroup },
    { label: "PATIENT ID", value: patient.patientId },
    { label: "LAST REPORT", value: patient.lastReport },
  ];

  return (
    <div className="gradient-hero rounded-2xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-white/5 blur-xl" />
      <div className="relative">
        <p className="text-sm font-medium text-white/80">Welcome back,</p>
        <h2 className="mt-1 text-4xl md:text-5xl font-bold tracking-tight">{patient.name}</h2>

        <div className="mt-8 border-t border-white/15 pt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-[11px] font-semibold tracking-widest text-white/70">{s.label}</p>
              <p className="mt-1 text-xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
