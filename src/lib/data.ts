import fs from "fs";
import path from "path";
import type { ContentItem, FeedDay, DayMeta, Stats } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const FEED_DIR = path.join(DATA_DIR, "feed");

export function getStats(): Stats {
  const filePath = path.join(DATA_DIR, "stats.json");
  if (!fs.existsSync(filePath)) {
    return {
      totalItems: 0,
      totalDays: 0,
      sourceCounts: { twitter: 0, youtube: 0, podcast: 0, github: 0 },
      topTopics: [],
      dailyVolume: [],
      lastUpdated: new Date().toISOString(),
    };
  }
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

export function getIndex(): DayMeta[] {
  const filePath = path.join(DATA_DIR, "index.json");
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

export function getFeedDay(date: string): FeedDay | null {
  const filePath = path.join(FEED_DIR, `${date}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

export function getLatestFeedDay(): FeedDay | null {
  const index = getIndex();
  if (index.length === 0) return null;
  const sorted = [...index].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  return getFeedDay(sorted[0].date);
}

export function getAllFeedItems(days: number = 7) {
  const index = getIndex();
  const sorted = [...index]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, days);

  const items = sorted.flatMap((meta) => {
    const day = getFeedDay(meta.date);
    return day ? day.items : [];
  });

  return items;
}

export function getGroupedFeedItems(days: number = 7): { date: string; items: ContentItem[] }[] {
  const index = getIndex();
  const sorted = [...index]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, days);

  return sorted
    .map((meta) => {
      const day = getFeedDay(meta.date);
      return { date: meta.date, items: day ? day.items : [] };
    })
    .filter((g) => g.items.length > 0);
}
