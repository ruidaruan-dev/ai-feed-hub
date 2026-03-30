"use client";

import { useState, useMemo, useCallback } from "react";
import type { ContentItem, Source } from "@/lib/types";
import { useLanguage } from "@/hooks/useLanguage";
import { useReadTracker } from "@/hooks/useReadTracker";
import { ContentCard, type ViewMode } from "./ContentCard";
import { DailyBrief } from "./DailyBrief";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Search,
  LayoutGrid,
  List,
  AlignJustify,
  ArrowDownWideNarrow,
} from "lucide-react";

interface DateGroup {
  date: string;
  items: ContentItem[];
}

interface ContentGridProps {
  groups: DateGroup[];
}

const SOURCE_FILTERS: { value: Source | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "twitter", label: "X / Twitter" },
  { value: "youtube", label: "YouTube" },
  { value: "podcast", label: "Podcasts" },
  { value: "github", label: "GitHub" },
];

type SortMode = "time" | "source" | "topic";

const VIEW_ICONS: { value: ViewMode; icon: typeof LayoutGrid }[] = [
  { value: "card", icon: LayoutGrid },
  { value: "list", icon: List },
  { value: "headline", icon: AlignJustify },
];

function formatDateLabel(dateStr: string, todayLabel: string, yesterdayLabel: string): string {
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  if (dateStr === todayStr) return todayLabel;
  if (dateStr === yesterdayStr) return yesterdayLabel;
  // Format as "Mar 28" or similar
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function ContentGrid({ groups }: ContentGridProps) {
  const { t } = useLanguage();
  const { isRead, markRead } = useReadTracker();
  const [sourceFilter, setSourceFilter] = useState<Source | "all">("all");
  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("card");
  const [sortMode, setSortMode] = useState<SortMode>("time");

  // Collect all unique topics across all items
  const allTopics = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const g of groups) {
      for (const item of g.items) {
        for (const topic of item.topics) {
          counts[topic] = (counts[topic] || 0) + 1;
        }
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([t]) => t);
  }, [groups]);

  const allItems = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  // Today's items
  const todayStr = new Date().toISOString().split("T")[0];
  const todayItems = useMemo(
    () => groups.find((g) => g.date === todayStr)?.items || [],
    [groups, todayStr]
  );

  // Filter function
  const filterItem = useCallback(
    (item: ContentItem) => {
      if (sourceFilter !== "all" && item.source !== sourceFilter) return false;
      if (topicFilter !== "all" && !item.topics.includes(topicFilter)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (
          !item.title.toLowerCase().includes(q) &&
          !item.author.toLowerCase().includes(q) &&
          !item.summary.en.toLowerCase().includes(q) &&
          !item.summary.zh.includes(q) &&
          !item.topics.some((t) => t.includes(q))
        ) {
          return false;
        }
      }
      return true;
    },
    [sourceFilter, topicFilter, searchQuery]
  );

  // Sort comparator
  const sortItems = useCallback(
    (items: ContentItem[]) => {
      const sorted = [...items];
      switch (sortMode) {
        case "source":
          sorted.sort((a, b) => a.source.localeCompare(b.source));
          break;
        case "topic":
          sorted.sort((a, b) => (a.topics[0] || "").localeCompare(b.topics[0] || ""));
          break;
        case "time":
        default:
          sorted.sort(
            (a, b) =>
              new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
          );
      }
      return sorted;
    },
    [sortMode]
  );

  // Build filtered + sorted groups
  const filteredGroups = useMemo(() => {
    return groups
      .map((g) => ({
        date: g.date,
        items: sortItems(g.items.filter(filterItem)),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, filterItem, sortItems]);

  const totalFiltered = filteredGroups.reduce((s, g) => s + g.items.length, 0);

  // Spotlight: first group's top 1 high-priority item (card view only)
  const spotlightId = useMemo(() => {
    if (viewMode !== "card" || filteredGroups.length === 0) return null;
    const first = filteredGroups[0];
    const highPri = first.items.find((i) => i.metadata?.priority === "high");
    return highPri?.id || null;
  }, [filteredGroups, viewMode]);

  return (
    <div className="space-y-4">
      {/* Daily Brief */}
      <DailyBrief todayItems={todayItems} allItems={allItems} />

      {/* Toolbar */}
      <div className="flex flex-col gap-3">
        {/* Row 1: Source filters + view/sort controls + search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {SOURCE_FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setSourceFilter(f.value)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  sourceFilter === f.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {/* View mode toggle */}
            <div className="flex items-center rounded-md border border-border">
              {VIEW_ICONS.map(({ value, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => setViewMode(value)}
                  className={cn(
                    "p-1.5 transition-colors",
                    viewMode === value
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  title={
                    value === "card"
                      ? t("cardView")
                      : value === "list"
                        ? t("listView")
                        : t("headlineView")
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
            {/* Sort dropdown */}
            <div className="relative">
              <button
                className="flex items-center gap-1 rounded-md border border-border px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => {
                  const modes: SortMode[] = ["time", "source", "topic"];
                  const idx = modes.indexOf(sortMode);
                  setSortMode(modes[(idx + 1) % modes.length]);
                }}
              >
                <ArrowDownWideNarrow className="h-3.5 w-3.5" />
                <span>
                  {sortMode === "time"
                    ? t("sortByTime")
                    : sortMode === "source"
                      ? t("sortBySource")
                      : t("sortByTopic")}
                </span>
              </button>
            </div>
            {/* Search */}
            <div className="relative w-full sm:w-48">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t("search")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-8 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Topic filter chips */}
        {allTopics.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setTopicFilter("all")}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                topicFilter === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              )}
            >
              {t("allTopics")}
            </button>
            {allTopics.map((topic) => (
              <button
                key={topic}
                onClick={() => setTopicFilter(topic === topicFilter ? "all" : topic)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                  topicFilter === topic
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent"
                )}
              >
                {topic}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results count */}
      <p className="text-xs text-muted-foreground">
        {totalFiltered} {t("items")}
      </p>

      {/* Content */}
      {totalFiltered === 0 ? (
        <div className="flex items-center justify-center rounded-lg border border-dashed border-border py-16">
          <p className="text-sm text-muted-foreground">{t("noResults")}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredGroups.map((group) => (
            <section key={group.date}>
              {/* Sticky date header */}
              <div className="sticky top-14 z-10 -mx-4 px-4 py-2 bg-background/90 backdrop-blur-sm border-b border-border mb-3">
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {formatDateLabel(group.date, t("today"), t("yesterday"))}
                  <span className="ml-2 text-muted-foreground/60 font-normal normal-case">
                    {group.items.length} {t("items")}
                  </span>
                </h2>
              </div>

              {/* Items */}
              {viewMode === "headline" ? (
                <div className="divide-y divide-border rounded-lg border border-border bg-card overflow-hidden">
                  {group.items.map((item) => (
                    <ContentCard
                      key={item.id}
                      item={item}
                      viewMode={viewMode}
                      isRead={isRead(item.id)}
                      onRead={markRead}
                    />
                  ))}
                </div>
              ) : viewMode === "list" ? (
                <div className="space-y-2">
                  {group.items.map((item) => (
                    <ContentCard
                      key={item.id}
                      item={item}
                      viewMode={viewMode}
                      isRead={isRead(item.id)}
                      onRead={markRead}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <ContentCard
                      key={item.id}
                      item={item}
                      viewMode={viewMode}
                      isRead={isRead(item.id)}
                      onRead={markRead}
                      isSpotlight={item.id === spotlightId}
                    />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
