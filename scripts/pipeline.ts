import fs from "fs";
import path from "path";
import type { ContentItem, FeedDay, DayMeta, Stats, SourcesConfig, Source } from "../src/lib/types";
import { fetchTwitter } from "./fetchers/twitter";
import { fetchYouTube } from "./fetchers/youtube";
import { fetchPodcasts } from "./fetchers/podcasts";
import { fetchGitHub } from "./fetchers/github";
import { normalizeItems } from "./processors/normalizer";
import { deduplicate, loadRecentIds } from "./processors/deduplicator";
import { summarizeItemsFree } from "./processors/summarizer-free";

const DATA_DIR = path.join(process.cwd(), "data");
const FEED_DIR = path.join(DATA_DIR, "feed");

async function main() {
  console.log("=== AI Feed Hub Pipeline (Free Mode) ===");
  console.log(`Date: ${new Date().toISOString()}`);
  console.log("Sources: RSSHub + YouTube RSS + Podcast RSS + GitHub RSSHub");
  console.log("No API keys required.\n");

  // Ensure directories exist
  fs.mkdirSync(FEED_DIR, { recursive: true });

  // Load config
  const config: SourcesConfig = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "config", "sources.json"), "utf-8")
  );

  // Load existing IDs for dedup
  const existingIds = loadRecentIds(7);
  console.log(`Loaded ${existingIds.size} existing IDs for dedup`);

  // Run all fetchers in parallel (all use free RSS sources)
  console.log("\n--- Fetching (all free RSS) ---");
  const results = await Promise.allSettled([
    fetchTwitter(config.twitter),
    fetchYouTube(config.youtube),
    fetchPodcasts(config.podcasts),
    fetchGitHub(config.github),
  ]);

  const sourceNames: Source[] = ["twitter", "youtube", "podcast", "github"];
  const allRaw: Partial<ContentItem>[] = [];
  const errors: string[] = [];

  results.forEach((result, i) => {
    if (result.status === "fulfilled") {
      console.log(`${sourceNames[i]}: ${result.value.length} items`);
      allRaw.push(...result.value);
    } else {
      console.error(`${sourceNames[i]}: FAILED - ${result.reason}`);
      errors.push(`${sourceNames[i]}: ${result.reason}`);
    }
  });

  if (allRaw.length === 0) {
    console.warn("\nNo items fetched from any source. Exiting.");
    process.exit(0);
  }

  // Normalize
  console.log("\n--- Normalizing ---");
  const normalized = normalizeItems(allRaw);
  console.log(`Normalized: ${normalized.length} items`);

  // Deduplicate
  console.log("\n--- Deduplicating ---");
  const unique = deduplicate(normalized, existingIds);
  console.log(`After dedup: ${unique.length} items (removed ${normalized.length - unique.length})`);

  if (unique.length === 0) {
    console.log("No new items after dedup. Exiting.");
    process.exit(0);
  }

  // Classify topics (free, keyword-based, no AI API)
  console.log("\n--- Classifying (keyword-based, free) ---");
  const classified = summarizeItemsFree(unique);
  console.log(`Classified: ${classified.length} items`);

  // Write daily feed file
  const today = new Date().toISOString().split("T")[0];
  const feedDay: FeedDay = {
    date: today,
    itemCount: classified.length,
    items: classified.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    ),
  };

  const feedPath = path.join(FEED_DIR, `${today}.json`);
  
  // If today's file already exists, merge items
  if (fs.existsSync(feedPath)) {
    const existing: FeedDay = JSON.parse(fs.readFileSync(feedPath, "utf-8"));
    const existingItemIds = new Set(existing.items.map((i) => i.id));
    const newItems = classified.filter((i) => !existingItemIds.has(i.id));
    feedDay.items = [...existing.items, ...newItems].sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
    feedDay.itemCount = feedDay.items.length;
  }

  fs.writeFileSync(feedPath, JSON.stringify(feedDay, null, 2));
  console.log(`\nWrote ${feedPath}: ${feedDay.itemCount} items`);

  // Update index
  updateIndex(feedDay);
  
  // Update stats
  updateStats();

  console.log("\n=== Pipeline Complete (cost: $0) ===");
  if (errors.length) {
    console.warn("Errors:", errors.join("; "));
  }
}

function updateIndex(newDay: FeedDay) {
  const indexPath = path.join(DATA_DIR, "index.json");
  let index: DayMeta[] = [];
  if (fs.existsSync(indexPath)) {
    index = JSON.parse(fs.readFileSync(indexPath, "utf-8"));
  }

  const sourceCounts: Record<Source, number> = {
    twitter: 0,
    youtube: 0,
    podcast: 0,
    github: 0,
  };
  for (const item of newDay.items) {
    sourceCounts[item.source]++;
  }

  // Remove existing entry for same date
  index = index.filter((d) => d.date !== newDay.date);
  index.push({
    date: newDay.date,
    itemCount: newDay.itemCount,
    sources: sourceCounts,
  });

  // Keep last 30 days
  index.sort((a, b) => b.date.localeCompare(a.date));
  index = index.slice(0, 30);

  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2));
  console.log(`Updated index.json: ${index.length} days`);
}

function updateStats() {
  const indexPath = path.join(DATA_DIR, "index.json");
  if (!fs.existsSync(indexPath)) return;

  const index: DayMeta[] = JSON.parse(fs.readFileSync(indexPath, "utf-8"));
  const allSources: Source[] = ["twitter", "youtube", "podcast", "github"];

  const sourceCounts: Record<Source, number> = {
    twitter: 0,
    youtube: 0,
    podcast: 0,
    github: 0,
  };
  let totalItems = 0;
  for (const day of index) {
    totalItems += day.itemCount;
    for (const src of allSources) {
      sourceCounts[src] += day.sources[src] || 0;
    }
  }

  const dailyVolume = index.map((day) => ({
    date: day.date,
    twitter: day.sources.twitter || 0,
    youtube: day.sources.youtube || 0,
    podcast: day.sources.podcast || 0,
    github: day.sources.github || 0,
  }));

  const topicCounts: Record<string, number> = {};
  for (const day of index.slice(0, 7)) {
    const feedPath = path.join(FEED_DIR, `${day.date}.json`);
    if (!fs.existsSync(feedPath)) continue;
    const feed: FeedDay = JSON.parse(fs.readFileSync(feedPath, "utf-8"));
    for (const item of feed.items) {
      for (const topic of item.topics) {
        topicCounts[topic] = (topicCounts[topic] || 0) + 1;
      }
    }
  }
  const topTopics = Object.entries(topicCounts)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);

  const stats: Stats = {
    totalItems,
    totalDays: index.length,
    sourceCounts,
    topTopics,
    dailyVolume: dailyVolume.sort((a, b) => a.date.localeCompare(b.date)),
    lastUpdated: new Date().toISOString(),
  };

  fs.writeFileSync(
    path.join(DATA_DIR, "stats.json"),
    JSON.stringify(stats, null, 2)
  );
  console.log("Updated stats.json");
}

main().catch((err) => {
  console.error("Pipeline failed:", err);
  process.exit(1);
});
