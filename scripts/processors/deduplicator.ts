import fs from "fs";
import path from "path";
import type { ContentItem } from "../../src/lib/types";

const FEED_DIR = path.join(process.cwd(), "data", "feed");

export function loadRecentIds(days: number = 7): Set<string> {
  const ids = new Set<string>();
  if (!fs.existsSync(FEED_DIR)) return ids;

  const files = fs.readdirSync(FEED_DIR).sort().reverse().slice(0, days);
  for (const file of files) {
    try {
      const data = JSON.parse(
        fs.readFileSync(path.join(FEED_DIR, file), "utf-8")
      );
      for (const item of data.items || []) {
        ids.add(item.id);
      }
    } catch {
      // skip corrupted files
    }
  }
  return ids;
}

export function deduplicate(
  items: ContentItem[],
  existingIds: Set<string>
): ContentItem[] {
  const seen = new Set<string>(existingIds);
  const result: ContentItem[] = [];

  for (const item of items) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    result.push(item);
  }

  return result;
}
