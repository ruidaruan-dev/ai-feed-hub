"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import type { Stats, ContentItem } from "@/lib/types";
import { StatsCards } from "./StatsCards";

const TrendChart = dynamic(
  () => import("./TrendChart").then((m) => ({ default: m.TrendChart })),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[320px] w-full rounded-lg" />,
  }
);

const CategoryBreakdown = dynamic(
  () =>
    import("./CategoryBreakdown").then((m) => ({
      default: m.CategoryBreakdown,
    })),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[280px] w-full rounded-lg" />,
  }
);

const TopTopics = dynamic(
  () => import("./TopTopics").then((m) => ({ default: m.TopTopics })),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[320px] w-full rounded-lg" />,
  }
);

const RecentHighlights = dynamic(
  () =>
    import("./RecentHighlights").then((m) => ({
      default: m.RecentHighlights,
    })),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[200px] w-full rounded-lg" />,
  }
);

interface DashboardClientProps {
  stats: Stats;
  todayItems: ContentItem[];
}

export function DashboardClient({ stats, todayItems }: DashboardClientProps) {
  const activeSources = (
    Object.values(stats.sourceCounts) as number[]
  ).filter((c) => c > 0).length;

  return (
    <div className="space-y-4">
      <StatsCards
        totalItems={stats.totalItems}
        sourcesActive={activeSources}
        todayNew={todayItems.length}
        topTopic={stats.topTopics[0]?.topic || "-"}
      />

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <TrendChart data={stats.dailyVolume} />
        </div>
        <div className="lg:col-span-2">
          <CategoryBreakdown sourceCounts={stats.sourceCounts} />
        </div>
      </div>

      <TopTopics topics={stats.topTopics.slice(0, 10)} />

      <RecentHighlights items={todayItems} />
    </div>
  );
}
