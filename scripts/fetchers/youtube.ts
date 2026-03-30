import Parser from "rss-parser";
import type { ContentItem } from "../../src/lib/types";
import type { SourcesConfig } from "../../src/lib/types";

const parser = new Parser();

export async function fetchYouTube(
  config: SourcesConfig["youtube"]
): Promise<Partial<ContentItem>[]> {
  const items: Partial<ContentItem>[] = [];
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 3); // last 3 days

  for (const channel of config.channels) {
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channel.channelId}`;

    try {
      const feed = await parser.parseURL(feedUrl);
      for (const entry of feed.items || []) {
        const pubDate = entry.pubDate
          ? new Date(entry.pubDate)
          : new Date();
        if (pubDate < cutoff) continue;

        const videoId =
          entry.id?.replace("yt:video:", "") ||
          entry.link?.match(/v=([^&]+)/)?.[1] ||
          "";

        items.push({
          source: "youtube",
          sourceId: videoId || entry.guid || entry.link || "",
          url: entry.link || `https://www.youtube.com/watch?v=${videoId}`,
          title: entry.title || "",
          author: channel.name,
          publishedAt: pubDate.toISOString(),
          thumbnailUrl: videoId
            ? `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`
            : undefined,
          metadata: {
            channelId: channel.channelId,
            videoId,
            description: (entry.contentSnippet || entry.content || "").slice(
              0,
              500
            ),
            priority: channel.priority,
          },
        });
      }
      console.log(`  [YouTube] Fetched ${channel.name}`);
    } catch (err) {
      console.warn(
        `  [YouTube] Failed ${channel.name}:`,
        (err as Error).message
      );
    }
  }

  return items;
}
