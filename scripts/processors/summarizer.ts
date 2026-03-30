import OpenAI from "openai";
import type { ContentItem } from "../../src/lib/types";

const BATCH_SIZE = 5;
const MAX_CONCURRENT = 3;

export async function summarizeItems(
  items: ContentItem[],
  apiKey: string
): Promise<ContentItem[]> {
  if (!apiKey) {
    console.warn("No OPENAI_API_KEY set, skipping summarization");
    return items.map((item) => ({
      ...item,
      summary: {
        en: item.title.slice(0, 150),
        zh: "",
      },
      topics: item.topics.length ? item.topics : ["uncategorized"],
    }));
  }

  const client = new OpenAI({ apiKey });
  const results: ContentItem[] = [];

  // Process in batches
  for (let i = 0; i < items.length; i += BATCH_SIZE * MAX_CONCURRENT) {
    const chunk = items.slice(i, i + BATCH_SIZE * MAX_CONCURRENT);
    const promises = chunk.map((item) => summarizeOne(client, item));
    const settled = await Promise.allSettled(promises);

    for (let j = 0; j < settled.length; j++) {
      if (settled[j].status === "fulfilled") {
        results.push((settled[j] as PromiseFulfilledResult<ContentItem>).value);
      } else {
        // Fallback on failure
        results.push({
          ...chunk[j],
          summary: { en: chunk[j].title.slice(0, 150), zh: "" },
          topics: chunk[j].topics.length
            ? chunk[j].topics
            : ["uncategorized"],
        });
        console.warn(
          `Summarization failed for ${chunk[j].id}:`,
          (settled[j] as PromiseRejectedResult).reason
        );
      }
    }
  }

  return results;
}

async function summarizeOne(
  client: OpenAI,
  item: ContentItem
): Promise<ContentItem> {
  const contentText = [
    `Source: ${item.source}`,
    `Title: ${item.title}`,
    `Author: ${item.author}`,
    item.metadata?.description
      ? `Description: ${String(item.metadata.description).slice(0, 500)}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You are a tech content summarizer. Given a piece of AI/tech content, produce a JSON response with:
- "en": A 2-3 sentence English summary
- "zh": A 2-3 sentence Chinese summary  
- "topics": An array of 1-3 topic tags (lowercase, e.g. "llm", "computer-vision", "open-source", "ai-agent", "research", "product-launch")

Return ONLY valid JSON.`,
      },
      {
        role: "user",
        content: contentText,
      },
    ],
    max_tokens: 300,
    temperature: 0.3,
  });

  const text = response.choices[0]?.message?.content || "{}";
  const parsed = JSON.parse(text);

  return {
    ...item,
    summary: {
      en: parsed.en || item.title,
      zh: parsed.zh || "",
    },
    topics: Array.isArray(parsed.topics) ? parsed.topics : ["uncategorized"],
  };
}
