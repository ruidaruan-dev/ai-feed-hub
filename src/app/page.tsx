import { getStats, getLatestFeedDay } from "@/lib/data";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export default function DashboardPage() {
  const stats = getStats();
  const latestDay = getLatestFeedDay();
  const todayItems = latestDay?.items || [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <DashboardClient stats={stats} todayItems={todayItems} />
    </div>
  );
}
