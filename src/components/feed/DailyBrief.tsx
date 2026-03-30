"use client";

import { useLanguage } from "@/hooks/useLanguage";
import type { ContentItem } from "@/lib/types";
import { Sparkles } from "lucide-react";

interface DailyBriefProps {
  todayItems: ContentItem[];
  allItems: ContentItem[];
}

export function DailyBrief({ todayItems, allItems }: DailyBriefProps) {
  const { lang, t } = useLanguage();

  if (allItems.length === 0) return null;

  // Compute top topics from today's items (or all if no today)
  const source = todayItems.length > 0 ? todayItems : allItems;
  const topicCounts: Record<string, number> = {};
  for (const item of source) {
    for (const topic of item.topics) {
      topicCounts[topic] = (topicCounts[topic] || 0) + 1;
    }
  }
  const topTopics = Object.entries(topicCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([t]) => t);

  // Pick top 2 highlight titles (high priority first)
  const highlights = [...source]
    .sort((a, b) => {
      const pa = a.metadata?.priority === "high" ? 1 : 0;
      const pb = b.metadata?.priority === "high" ? 1 : 0;
      return pb - pa;
    })
    .slice(0, 2);

  const count = todayItems.length > 0 ? todayItems.length : allItems.length;
  const label = todayItems.length > 0 ? t("today") : "";

  return (
    <div className="rounded-lg border border-border bg-card/50 p-4">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-medium">{t("dailyBrief")}</h3>
      </div>
      <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
        <p>
          {label && <span className="font-medium text-foreground">{label}: </span>}
          <span className="text-foreground font-medium">{count}</span> {t("newItems")}
          {topTopics.length > 0 && (
            <>
              {" "}&middot; {t("topTopicsToday")}:{" "}
              {topTopics.map((topic, i) => (
                <span key={topic}>
                  <span className="text-primary">{topic}</span>
                  {i < topTopics.length - 1 && ", "}
                </span>
              ))}
            </>
          )}
        </p>
        {highlights.length > 0 && (
          <p>
            <span className="font-medium text-foreground">{t("highlights")}: </span>
            {highlights.map((item, i) => {
              const title = item.title.length > 60 ? item.title.slice(0, 57) + "..." : item.title;
              return (
                <span key={item.id}>
                  {title}
                  {i < highlights.length - 1 && " | "}
                </span>
              );
            })}
          </p>
        )}
      </div>
    </div>
  );
}
