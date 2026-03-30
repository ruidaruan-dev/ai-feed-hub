"use client";

import type { ContentItem } from "@/lib/types";
import { useLanguage } from "@/hooks/useLanguage";
import { SourceBadge } from "./SourceBadge";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { ExternalLink, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type ViewMode = "card" | "list" | "headline";

interface ContentCardProps {
  item: ContentItem;
  viewMode: ViewMode;
  isRead: boolean;
  onRead: (id: string) => void;
  isSpotlight?: boolean;
}

export function ContentCard({ item, viewMode, isRead, onRead, isSpotlight }: ContentCardProps) {
  const { lang } = useLanguage();
  const summary =
    lang === "zh" && item.summary.zh ? item.summary.zh : item.summary.en;
  const priority = item.metadata?.priority as string | undefined;

  const handleClick = () => {
    onRead(item.id);
  };

  if (viewMode === "headline") {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={cn(
          "group flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-accent/40",
          isRead && "opacity-50"
        )}
      >
        <SourceBadge source={item.source} />
        <h3 className={cn(
          "flex-1 text-sm leading-snug truncate",
          priority === "high" && "font-medium"
        )}>
          {item.title}
        </h3>
        <span className="shrink-0 text-xs text-muted-foreground whitespace-nowrap">
          {formatDistanceToNow(new Date(item.publishedAt), { addSuffix: true })}
        </span>
        {isRead && <Check className="h-3 w-3 shrink-0 text-muted-foreground" />}
      </a>
    );
  }

  if (viewMode === "list") {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={cn(
          "group flex gap-4 rounded-lg border border-border bg-card p-3 transition-colors hover:border-muted-foreground/30 hover:bg-accent/30",
          isRead && "opacity-60",
          priority === "high" && "border-l-2 border-l-primary"
        )}
      >
        {item.thumbnailUrl && (
          <div className="hidden sm:block shrink-0 w-20 h-14 rounded overflow-hidden bg-muted">
            <img
              src={item.thumbnailUrl}
              alt={item.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        )}
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <SourceBadge source={item.source} />
            <h3 className="text-sm font-medium leading-snug truncate">
              {item.title}
            </h3>
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {summary}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="truncate">{item.author}</span>
            <span>&middot;</span>
            <span className="whitespace-nowrap">
              {formatDistanceToNow(new Date(item.publishedAt), { addSuffix: true })}
            </span>
            {item.topics.slice(0, 2).map((topic) => (
              <Badge key={topic} variant="secondary" className="text-[10px] px-1.5 py-0">
                {topic}
              </Badge>
            ))}
            {isRead && (
              <span className="ml-auto flex items-center gap-0.5 text-muted-foreground">
                <Check className="h-3 w-3" />
              </span>
            )}
          </div>
        </div>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 mt-1" />
      </a>
    );
  }

  // Card view (default) — with spotlight variant
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={cn(
        "group flex flex-col rounded-lg border border-border bg-card transition-colors hover:border-muted-foreground/30 hover:bg-accent/30 overflow-hidden",
        isRead && "opacity-60",
        isSpotlight && "sm:col-span-2 lg:col-span-3 sm:flex-row",
        priority === "high" && !isSpotlight && "ring-1 ring-primary/20"
      )}
    >
      {item.thumbnailUrl && (
        <div className={cn(
          "relative overflow-hidden bg-muted",
          isSpotlight ? "sm:w-1/3 aspect-video sm:aspect-auto" : "aspect-video w-full"
        )}>
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
            loading="lazy"
          />
        </div>
      )}
      <div className={cn(
        "flex flex-1 flex-col gap-2 p-4",
        isSpotlight && "justify-center"
      )}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SourceBadge source={item.source} />
            {isRead && (
              <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                <Check className="h-3 w-3" />
              </span>
            )}
          </div>
          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <h3 className={cn(
          "font-medium leading-snug",
          isSpotlight ? "text-base line-clamp-3" : "text-sm line-clamp-2"
        )}>
          {item.title}
        </h3>
        <p className={cn(
          "text-xs text-muted-foreground leading-relaxed",
          isSpotlight ? "line-clamp-4" : "line-clamp-3"
        )}>
          {summary}
        </p>
        <div className="mt-auto flex flex-wrap gap-1 pt-1">
          {item.topics.slice(0, isSpotlight ? 5 : 3).map((topic) => (
            <Badge key={topic} variant="secondary" className="text-[10px] px-1.5 py-0">
              {topic}
            </Badge>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
          <span className="truncate">{item.author}</span>
          <span>&middot;</span>
          <span className="whitespace-nowrap">
            {formatDistanceToNow(new Date(item.publishedAt), { addSuffix: true })}
          </span>
        </div>
      </div>
    </a>
  );
}
