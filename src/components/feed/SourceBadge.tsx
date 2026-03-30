import type { Source } from "@/lib/types";
import { cn } from "@/lib/utils";

const config: Record<Source, { label: string; className: string }> = {
  twitter: {
    label: "X",
    className: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  },
  youtube: {
    label: "YT",
    className: "bg-red-500/15 text-red-400 border-red-500/20",
  },
  podcast: {
    label: "Pod",
    className: "bg-purple-500/15 text-purple-400 border-purple-500/20",
  },
  github: {
    label: "GH",
    className: "bg-green-500/15 text-green-400 border-green-500/20",
  },
};

export function SourceBadge({ source }: { source: Source }) {
  const c = config[source];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-semibold uppercase",
        c.className
      )}
    >
      {c.label}
    </span>
  );
}
