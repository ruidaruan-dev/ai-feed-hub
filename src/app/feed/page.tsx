import { getGroupedFeedItems } from "@/lib/data";
import { ContentGrid } from "@/components/feed/ContentGrid";

export default function FeedPage() {
  const groups = getGroupedFeedItems(30);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <ContentGrid groups={groups} />
    </div>
  );
}
