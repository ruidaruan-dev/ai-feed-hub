"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { SourceBadge } from "@/components/feed/SourceBadge";
import type { ContentItem } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";
import { ExternalLink } from "lucide-react";

interface RecentHighlightsProps {
  items: ContentItem[];
}

export function RecentHighlights({ items }: RecentHighlightsProps) {
  const { lang, t } = useLanguage();

  if (items.length === 0) return null;

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-4 text-sm font-medium text-muted-foreground">
        {t("recentHighlights")}
      </h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {items.slice(0, 5).map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-2 rounded-lg border border-border p-3 transition-colors hover:border-muted-foreground/30 hover:bg-accent/50"
          >
            <div className="flex items-center justify-between">
              <SourceBadge source={item.source} />
              <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <h4 className="text-sm font-medium leading-snug line-clamp-2">
              {item.title}
            </h4>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {lang === "zh" && item.summary.zh
                ? item.summary.zh
                : item.summary.en}
            </p>
            <div className="mt-auto flex items-center gap-2 text-xs text-muted-foreground">
              <span className="truncate">{item.author}</span>
              <span>&middot;</span>
              <span className="whitespace-nowrap">
                {formatDistanceToNow(new Date(item.publishedAt), {
                  addSuffix: true,
                })}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
