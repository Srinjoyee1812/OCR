interface HealthStatusCardProps {
  status: string;
  finalized: boolean;
  normalCount: number;
  attentionCount: number;
  lastAnalysis: string;
  onView?: () => void;
}

export function HealthStatusCard({
  status,
  finalized,
  normalCount,
  attentionCount,
  lastAnalysis,
  onView,
}: HealthStatusCardProps) {
  return (
    <div className="card-soft p-6 h-full flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-bold tracking-widest text-muted-foreground">OVERALL HEALTH STATUS</p>
        {finalized && (
          <span className="rounded-full bg-success/20 text-success-foreground px-2.5 py-0.5 text-[10px] font-bold tracking-wider">
            FINALIZED
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive animate-pulse" />
        <span className="text-2xl font-bold text-destructive">{status}</span>
      </div>

      <div className="mt-6 space-y-2.5 text-sm flex-1">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Stats:</span>
          <span className="font-semibold">{normalCount} Normal / {attentionCount} Attention</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Last Analysis:</span>
          <span className="font-semibold">{lastAnalysis}</span>
        </div>
      </div>

      <button
        onClick={onView}
        className="mt-5 w-full rounded-xl border-2 border-primary text-primary font-semibold py-2.5 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
      >
        View Full Analysis
      </button>
    </div>
  );
}
