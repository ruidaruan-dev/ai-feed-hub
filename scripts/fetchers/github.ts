import Parser from "rss-parser";
import type { ContentItem } from "../../src/lib/types";
import type { SourcesConfig } from "../../src/lib/types";

const parser = new Parser();
const RSSHUB = "https://rsshub.app";

export async function fetchGitHub(
  config: SourcesConfig["github"]
): Promise<Partial<ContentItem>[]> {
  const items: Partial<ContentItem>[] = [];
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 3);

  // 1. Fetch releases from tracked repos via RSSHub (free, no token)
  for (const repo of config.trackedRepos) {
    if (!repo.trackReleases) continue;
    const feedUrl = `${RSSHUB}/github/release/${repo.repo}`;
    try {
      const feed = await parser.parseURL(feedUrl);
      for (const entry of (feed.items || []).slice(0, 3)) {
        const pubDate = entry.pubDate ? new Date(entry.pubDate) : new Date();
        if (pubDate < cutoff) continue;

        items.push({
          source: "github",
          sourceId: entry.guid || entry.link || `release-${repo.repo}-${pubDate.getTime()}`,
          url: entry.link || `https://github.com/${repo.repo}/releases`,
          title: entry.title || `${repo.repo}: New Release`,
          author: repo.repo.split("/")[0],
          publishedAt: pubDate.toISOString(),
          metadata: {
            type: "release",
            repo: repo.repo,
            description: (entry.contentSnippet || "").slice(0, 500),
          },
        });
      }
      console.log(`  [GitHub] Fetched releases for ${repo.repo}`);
    } catch (err) {
      console.warn(`  [GitHub] Release feed failed for ${repo.repo}:`, (err as Error).message);
    }
  }

  // 2. Fetch trending repos via RSSHub (free)
  for (const lang of config.trendingLanguages) {
    const feedUrl = `${RSSHUB}/github/trending/daily/${lang}`;
    try {
      const feed = await parser.parseURL(feedUrl);
      for (const entry of (feed.items || []).slice(0, 5)) {
        const repoName = entry.title?.split(" ")[0] || "";
        items.push({
          source: "github",
          sourceId: entry.guid || entry.link || `trending-${repoName}-${Date.now()}`,
          url: entry.link || `https://github.com/${repoName}`,
          title: entry.title || "Trending repo",
          author: repoName.split("/")[0] || "github",
          publishedAt: new Date().toISOString(),
          metadata: {
            type: "trending",
            repo: repoName,
            language: lang,
            description: (entry.contentSnippet || "").slice(0, 500),
          },
        });
      }
      console.log(`  [GitHub] Fetched trending for ${lang}`);
    } catch (err) {
      console.warn(`  [GitHub] Trending feed failed for ${lang}:`, (err as Error).message);
    }
  }

  return items;
}
