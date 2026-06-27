import { Sparkles, CheckCircle2, AlertTriangle, Download, Share2, Utensils, Moon, ScrollText, Droplet } from "lucide-react";
import { aiSummary } from "@/data/mockData";
type AISummary = typeof aiSummary;

const iconMap = { utensils: Utensils, moon: Moon, scroll: ScrollText, droplet: Droplet } as const;

interface HealthSummaryCardProps {
  summary: AISummary;
}

export function HealthSummaryCard({ summary }: HealthSummaryCardProps) {
  return (
    <div className="card-soft p-6 md:p-8 h-full">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent-cyan/20 text-accent-cyan px-4 py-2 text-xs font-bold tracking-wider">
          <Sparkles className="h-4 w-4" />
          AI HEALTH SUMMARY
        </span>
        <div className="flex items-center gap-2">
          <button className="grid h-9 w-9 place-items-center rounded-lg hover:bg-accent transition-colors" aria-label="Download">
            <Download className="h-4 w-4 text-muted-foreground" />
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-lg hover:bg-accent transition-colors" aria-label="Share">
            <Share2 className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs font-bold tracking-widest text-primary-deep">OVERALL SUMMARY</p>
        <p className="mt-2 text-foreground leading-relaxed">{summary.overall}</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-success/10 border border-success/20 p-5">
          <div className="flex items-center gap-2 text-success-foreground">
            <CheckCircle2 className="h-5 w-5" />
            <p className="text-xs font-bold tracking-widest">HEALTHY FINDINGS</p>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-foreground list-disc pl-5">
            {summary.healthy.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div className="rounded-xl bg-destructive/5 border border-destructive/15 p-5">
          <div className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            <p className="text-xs font-bold tracking-widest">NEEDS ATTENTION</p>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-foreground list-disc pl-5">
            {summary.attention.map((a) => (
              <li key={a.label}><span className="font-semibold">{a.label}:</span> {a.text}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs font-bold tracking-widest text-primary-deep">RECOMMENDATIONS</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {summary.recommendations.map((r) => {
            const Icon = iconMap[r.icon as keyof typeof iconMap];
            return (
              <li key={r.text} className="flex items-start gap-3 text-sm">
                <Icon className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span className="text-foreground">{r.text}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
