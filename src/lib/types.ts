export type Source = "twitter" | "youtube" | "podcast" | "github";

export interface BilingualText {
  en: string;
  zh: string;
}

export interface ContentItem {
  id: string;
  source: Source;
  sourceId: string;
  url: string;
  title: string;
  author: string;
  authorAvatar?: string;
  publishedAt: string; // ISO 8601
  fetchedAt: string; // ISO 8601
  summary: BilingualText;
  topics: string[];
  thumbnailUrl?: string;
  metadata: Record<string, unknown>;
}

export interface FeedDay {
  date: string; // YYYY-MM-DD
  itemCount: number;
  items: ContentItem[];
}

export interface DayMeta {
  date: string;
  itemCount: number;
  sources: Record<Source, number>;
}

export interface Stats {
  totalItems: number;
  totalDays: number;
  sourceCounts: Record<Source, number>;
  topTopics: { topic: string; count: number }[];
  dailyVolume: { date: string; twitter: number; youtube: number; podcast: number; github: number }[];
  lastUpdated: string;
}

// Config types
export interface TwitterAccount {
  handle: string;
  name: string;
  priority: "high" | "normal";
}

export interface YouTubeChannel {
  channelId: string;
  name: string;
  priority: "high" | "normal";
}

export interface PodcastFeed {
  url: string;
  name: string;
  priority: "high" | "normal";
}

export interface GitHubRepo {
  repo: string; // owner/name
  trackReleases: boolean;
}

export interface SourcesConfig {
  twitter: {
    rsshubBaseUrls: string[];
    accounts: TwitterAccount[];
  };
  youtube: {
    channels: YouTubeChannel[];
  };
  podcasts: {
    feeds: PodcastFeed[];
  };
  github: {
    trackedRepos: GitHubRepo[];
    trendingLanguages: string[];
    searchTopics: string[];
  };
}
