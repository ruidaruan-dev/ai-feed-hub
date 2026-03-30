import type { ContentItem } from "../../src/lib/types";
import { createHash } from "crypto";

export function normalizeItems(
  rawItems: Partial<ContentItem>[]
): ContentItem[] {
  return rawItems
    .filter((item) => item.sourceId && item.source && item.url)
    .map((item) => {
      const id = createHash("sha256")
        .update(`${item.source}:${item.sourceId}`)
        .digest("hex")
        .slice(0, 12);

      return {
        id,
        source: item.source!,
        sourceId: item.sourceId!,
        url: item.url!,
        title: (item.title || "").slice(0, 200),
        author: item.author || "Unknown",
        authorAvatar: item.authorAvatar,
        publishedAt: item.publishedAt || new Date().toISOString(),
        fetchedAt: new Date().toISOString(),
        summary: item.summary || { en: "", zh: "" },
        topics: item.topics || [],
        thumbnailUrl: item.thumbnailUrl,
        metadata: item.metadata || {},
      };
    });
}
