"use client";

import { useLanguage } from "@/hooks/useLanguage";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { Source } from "@/lib/types";

interface CategoryBreakdownProps {
  sourceCounts: Record<Source, number>;
}

const COLORS: Record<Source, string> = {
  twitter: "#60a5fa",
  youtube: "#f87171",
  podcast: "#a78bfa",
  github: "#4ade80",
};

const LABELS: Record<Source, string> = {
  twitter: "Twitter",
  youtube: "YouTube",
  podcast: "Podcast",
  github: "GitHub",
};

export function CategoryBreakdown({ sourceCounts }: CategoryBreakdownProps) {
  const { t } = useLanguage();

  const data = (Object.entries(sourceCounts) as [Source, number][])
    .filter(([, count]) => count > 0)
    .map(([source, count]) => ({
      name: LABELS[source],
      value: count,
      color: COLORS[source],
    }));

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-4 text-sm font-medium text-muted-foreground">
        {t("categoryBreakdown")}
      </h3>
      <div className="flex items-center gap-4">
        <div className="h-[200px] w-[200px] flex-shrink-0" style={{ minWidth: 0 }}>
          <ResponsiveContainer width={200} height={200}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0 0% 15%)",
                  border: "1px solid hsl(0 0% 25%)",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col gap-2">
          {data.map((d) => (
            <div key={d.name} className="flex items-center gap-2 text-sm">
              <div
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: d.color }}
              />
              <span className="text-muted-foreground">{d.name}</span>
              <span className="font-medium">{d.value}</span>
              <span className="text-xs text-muted-foreground">
                ({total > 0 ? Math.round((d.value / total) * 100) : 0}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
