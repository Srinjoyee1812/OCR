import { useState } from "react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { trendData } from "@/data/mockData";

const ranges = ["1M", "6M", "1Y", "All"] as const;
const series = [
  { key: "hemoglobin", label: "Hemoglobin" },
  { key: "bloodSugar", label: "Blood Sugar" },
] as const;

type SeriesKey = (typeof series)[number]["key"];

export function TrendsChart() {
  const [range, setRange] = useState<(typeof ranges)[number]>("6M");
  const [active, setActive] = useState<SeriesKey>("hemoglobin");

  const data = trendData[active];

  return (
    <div className="card-soft p-6 md:p-8">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:flex-wrap sm:justify-between">
        <div className="min-w-0">
          <h3 className="text-xl font-bold">Health Trends Analysis</h3>
          <p className="mt-1 text-sm text-muted-foreground">Tracking your progress over time</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex rounded-xl bg-muted p-1">
            {ranges.map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                  range === r ? "bg-primary-deep text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {series.map((s) => (
              <button
                key={s.key}
                onClick={() => setActive(s.key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition-colors ${
                  active === s.key
                    ? "bg-accent text-primary border-primary/40"
                    : "border-border text-foreground hover:bg-accent/50"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.72 0.16 160)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="oklch(0.72 0.16 160)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="oklch(0.92 0.012 260)" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: "oklch(0.4 0.02 240)" }} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)", fontSize: 12 }}
              labelStyle={{ fontWeight: 700 }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="oklch(0.55 0.16 160)"
              strokeWidth={3}
              fill="url(#trendFill)"
              dot={{ r: 4, fill: "oklch(0.55 0.16 160)", strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
