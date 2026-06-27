import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { BloodMetric } from "@/data/mockData";

const statusStyles: Record<BloodMetric["status"], string> = {
  NORMAL: "bg-success/15 text-success-foreground",
  HIGH: "bg-destructive/15 text-destructive",
  LOW: "bg-warning/15 text-warning-foreground",
  OPTIMAL: "bg-accent-cyan/15 text-accent-cyan",
};

interface BloodMetricCardProps {
  metric: BloodMetric;
}

export function BloodMetricCard({ metric }: BloodMetricCardProps) {
  const isAttention = metric.status === "HIGH" || metric.status === "LOW";
  const TrendIcon = metric.trend > 0 ? TrendingUp : metric.trend < 0 ? TrendingDown : Minus;
  const trendColor =
    metric.trend > 0
      ? isAttention ? "text-destructive" : "text-success-foreground"
      : metric.trend < 0
      ? "text-muted-foreground"
      : "text-muted-foreground";

  return (
    <div className={`card-soft card-soft-hover p-5 ${isAttention ? "border-destructive/30" : ""}`}>
      <p className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase">{metric.name}</p>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className={`text-3xl font-bold ${isAttention ? "text-destructive" : "text-foreground"}`}>
          {metric.value}
        </span>
        <span className="text-xs text-muted-foreground font-medium">{metric.unit}</span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider ${statusStyles[metric.status]}`}>
          {metric.status}
        </span>
        <span className={`inline-flex items-center gap-1 text-xs font-semibold ${trendColor}`}>
          <TrendIcon className="h-3 w-3" />
          {metric.trend === 0 ? "0%" : `${Math.abs(metric.trend)}%`}
        </span>
      </div>
      <div className="mt-4 pt-3 border-t border-border">
        <p className="text-xs text-muted-foreground">Range: {metric.range}</p>
      </div>
    </div>
  );
}
