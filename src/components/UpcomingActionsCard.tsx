import { Calendar, Briefcase, Bell } from "lucide-react";
import type { ActionItem } from "@/data/mockData";

const iconMap = { calendar: Calendar, kit: Briefcase, bell: Bell } as const;

const toneClasses: Record<ActionItem["tone"], string> = {
  rose: "bg-rose-100 text-rose-600",
  emerald: "bg-emerald-100 text-emerald-600",
  sky: "bg-sky-100 text-sky-600",
};

interface UpcomingActionsCardProps {
  actions: ActionItem[];
}

export function UpcomingActionsCard({ actions }: UpcomingActionsCardProps) {
  return (
    <div className="card-soft p-6 h-full">
      <p className="text-xs font-bold tracking-widest text-muted-foreground">UPCOMING ACTIONS</p>
      <ul className="mt-4 space-y-4">
        {actions.map((a) => {
          const Icon = iconMap[a.icon];
          return (
            <li key={a.id} className="flex items-start gap-3 group cursor-pointer rounded-lg -mx-2 px-2 py-1.5 hover:bg-accent/50 transition-colors">
              <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${toneClasses[a.tone]} group-hover:scale-105 transition-transform`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm leading-tight">{a.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{a.subtitle}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
