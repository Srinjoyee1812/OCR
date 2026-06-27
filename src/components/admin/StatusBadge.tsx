type Tone = "success" | "warning" | "destructive" | "info" | "muted";

const toneStyles: Record<Tone, string> = {
  success: "bg-success/20 text-success-foreground",
  warning: "bg-warning/20 text-warning-foreground",
  destructive: "bg-destructive/15 text-destructive",
  info: "bg-primary/15 text-primary",
  muted: "bg-muted text-muted-foreground",
};

const toneFor = (status: string): Tone => {
  const s = status.toLowerCase();
  if (["success", "finalized", "normal", "active", "completed"].includes(s)) return "success";
  if (["pending", "processing", "running", "needs attention"].includes(s)) return "warning";
  if (["failed", "critical", "suspended"].includes(s)) return "destructive";
  return "info";
};

export function StatusBadge({ status, tone }: { status: string; tone?: Tone }) {
  const t = tone ?? toneFor(status);
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${toneStyles[t]}`}>
      {status}
    </span>
  );
}
