import type { ContentItem } from "../../src/lib/types";

// Keyword-based topic classifier (free, no AI needed)
const TOPIC_KEYWORDS: Record<string, string[]> = {
  llm: ["llm", "gpt", "language model", "claude", "gemini", "llama", "mistral", "token", "prompt", "chatgpt"],
  "ai-agent": ["agent", "agentic", "autonomous", "tool use", "function call", "mcp"],
  rag: ["rag", "retrieval", "vector", "embedding", "knowledge base", "semantic search"],
  "open-source": ["open source", "open-source", "apache", "mit license", "release", "github"],
  "computer-vision": ["vision", "image", "video", "diffusion", "stable diffusion", "midjourney", "dalle", "visual"],
  robotics: ["robot", "embodied", "manipulation", "locomotion", "sim-to-real"],
  research: ["paper", "arxiv", "research", "study", "benchmark", "evaluation", "sota"],
  "product-launch": ["launch", "release", "announce", "introducing", "new feature", "update", "ship"],
  training: ["training", "fine-tune", "finetune", "rlhf", "pretraining", "distillation"],
  inference: ["inference", "serving", "deploy", "latency", "throughput", "quantization", "optimization"],
  multimodal: ["multimodal", "multi-modal", "audio", "speech", "voice", "text-to"],
  coding: ["code", "coding", "programming", "developer", "ide", "copilot", "cursor"],
  startup: ["startup", "funding", "raised", "valuation", "series", "venture", "yc"],
};

function classifyTopics(text: string): string[] {
  const lower = text.toLowerCase();
  const matches: string[] = [];
  for (const [topic, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      matches.push(topic);
    }
  }
  return matches.length > 0 ? matches.slice(0, 3) : ["ai"];
}

function extractSummary(item: ContentItem): { en: string; zh: string } {
  // Use description from metadata if available, otherwise title
  const desc = String(item.metadata?.description || "").trim();
  const text = desc || item.title;

  // Truncate to ~200 chars for a clean summary
  const en = text.length > 200 ? text.slice(0, 197) + "..." : text;

  return { en, zh: "" }; // zh left empty - no paid translation
}

export function summarizeItemsFree(items: ContentItem[]): ContentItem[] {
  return items.map((item) => {
    const fullText = [
      item.title,
      String(item.metadata?.description || ""),
    ].join(" ");

    return {
      ...item,
      summary: extractSummary(item),
      topics: classifyTopics(fullText),
    };
  });
}
