import Parser from "rss-parser";
import type { ContentItem } from "../../src/lib/types";
import type { SourcesConfig } from "../../src/lib/types";

const parser = new Parser();

export async function fetchTwitter(
  config: SourcesConfig["twitter"]
): Promise<Partial<ContentItem>[]> {
  const items: Partial<ContentItem>[] = [];
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 2); // last 2 days

  for (const account of config.accounts) {
    let fetched = false;

    for (const baseUrl of config.rsshubBaseUrls) {
      if (fetched) break;
      const feedUrl = `${baseUrl}/twitter/user/${account.handle}`;

      try {
        const feed = await parser.parseURL(feedUrl);
        for (const entry of feed.items || []) {
          const pubDate = entry.pubDate
            ? new Date(entry.pubDate)
            : new Date();
          if (pubDate < cutoff) continue;

          items.push({
            source: "twitter",
            sourceId: entry.guid || entry.link || `${account.handle}-${pubDate.getTime()}`,
            url: entry.link || `https://x.com/${account.handle}`,
            title: (entry.title || entry.contentSnippet || "").slice(0, 200),
            author: account.name,
            publishedAt: pubDate.toISOString(),
            metadata: {
              handle: account.handle,
              description: entry.contentSnippet || entry.content || "",
              priority: account.priority,
            },
          });
        }
        fetched = true;
        console.log(`  [Twitter] Fetched ${account.name} via ${baseUrl}`);
      } catch (err) {
        console.warn(
          `  [Twitter] Failed ${account.name} via ${baseUrl}:`,
          (err as Error).message
        );
      }
    }

    if (!fetched) {
      console.warn(`  [Twitter] All mirrors failed for ${account.name}`);
    }
  }

  return items;
}
