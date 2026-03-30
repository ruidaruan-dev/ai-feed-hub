"use client";

import { useLanguage } from "@/hooks/useLanguage";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface TopTopicsProps {
  topics: { topic: string; count: number }[];
}

export function TopTopics({ topics }: TopTopicsProps) {
  const { t } = useLanguage();

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-4 text-sm font-medium text-muted-foreground">
        {t("topTopics")}
      </h3>
      <div className="h-[250px]" style={{ minWidth: 0 }}>
        <ResponsiveContainer width="100%" height={250} minWidth={200}>
          <BarChart data={topics} layout="vertical" margin={{ left: 20 }}>
            <XAxis
              type="number"
              tick={{ fontSize: 11, fill: "hsl(0 0% 55%)" }}
            />
            <YAxis
              type="category"
              dataKey="topic"
              tick={{ fontSize: 11, fill: "hsl(0 0% 70%)" }}
              width={120}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 15%)",
                border: "1px solid hsl(0 0% 25%)",
                borderRadius: "8px",
                fontSize: 12,
              }}
            />
            <Bar
              dataKey="count"
              fill="hsl(0 0% 55%)"
              radius={[0, 4, 4, 0]}
              barSize={16}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
