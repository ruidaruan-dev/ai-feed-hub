import Parser from "rss-parser";
import type { ContentItem } from "../../src/lib/types";
import type { SourcesConfig } from "../../src/lib/types";

const parser = new Parser();

export async function fetchPodcasts(
  config: SourcesConfig["podcasts"]
): Promise<Partial<ContentItem>[]> {
  const items: Partial<ContentItem>[] = [];
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 7); // last 7 days (podcasts are less frequent)

  for (const feed of config.feeds) {
    try {
      const parsed = await parser.parseURL(feed.url);
      for (const entry of (parsed.items || []).slice(0, 5)) {
        const pubDate = entry.pubDate
          ? new Date(entry.pubDate)
          : new Date();
        if (pubDate < cutoff) continue;

        items.push({
          source: "podcast",
          sourceId: entry.guid || entry.link || `${feed.name}-${pubDate.getTime()}`,
          url: entry.link || entry.enclosure?.url || feed.url,
          title: entry.title || "",
          author: feed.name,
          publishedAt: pubDate.toISOString(),
          thumbnailUrl: parsed.image?.url || undefined,
          metadata: {
            description: (entry.contentSnippet || entry.content || "").slice(0, 500),
            duration: entry.itunes?.duration || "",
            audioUrl: entry.enclosure?.url || "",
            priority: feed.priority,
          },
        });
      }
      console.log(`  [Podcast] Fetched ${feed.name}`);
    } catch (err) {
      console.warn(
        `  [Podcast] Failed ${feed.name}:`,
        (err as Error).message
      );
    }
  }

  return items;
}
