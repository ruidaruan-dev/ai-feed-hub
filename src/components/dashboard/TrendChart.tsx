"use client";

import { useLanguage } from "@/hooks/useLanguage";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface TrendChartProps {
  data: {
    date: string;
    twitter: number;
    youtube: number;
    podcast: number;
    github: number;
  }[];
}

const COLORS = {
  twitter: "#60a5fa",
  youtube: "#f87171",
  podcast: "#a78bfa",
  github: "#4ade80",
};

export function TrendChart({ data }: TrendChartProps) {
  const { t } = useLanguage();

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-4 text-sm font-medium text-muted-foreground">
        {t("trendChart")}
      </h3>
      <div className="h-[250px]" style={{ minWidth: 0 }}>
        <ResponsiveContainer width="100%" height={250} minWidth={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 20%)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "hsl(0 0% 55%)" }}
              tickFormatter={(v) => v.slice(5)}
            />
            <YAxis tick={{ fontSize: 11, fill: "hsl(0 0% 55%)" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 15%)",
                border: "1px solid hsl(0 0% 25%)",
                borderRadius: "8px",
                fontSize: 12,
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: 12 }}
            />
            <Line
              type="monotone"
              dataKey="twitter"
              name="Twitter"
              stroke={COLORS.twitter}
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="youtube"
              name="YouTube"
              stroke={COLORS.youtube}
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="podcast"
              name="Podcast"
              stroke={COLORS.podcast}
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="github"
              name="GitHub"
              stroke={COLORS.github}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
