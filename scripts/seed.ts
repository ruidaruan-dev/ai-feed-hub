/**
 * Seed script: generates sample data with REAL URLs for local development.
 * Run with: npx tsx scripts/seed.ts
 */
import fs from "fs";
import path from "path";
import { createHash } from "crypto";
import type { ContentItem, FeedDay, DayMeta, Stats, Source } from "../src/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const FEED_DIR = path.join(DATA_DIR, "feed");

function makeId(source: string, sourceId: string) {
  return createHash("sha256")
    .update(`${source}:${sourceId}`)
    .digest("hex")
    .slice(0, 12);
}

function dayAgo(days: number, hours: number = 0): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(d.getHours() - hours);
  return d.toISOString();
}

const sampleData: { source: Source; items: Omit<ContentItem, "id" | "fetchedAt">[] }[] = [
  {
    source: "twitter",
    items: [
      {
        source: "twitter",
        sourceId: "tw-karpathy-profile",
        url: "https://x.com/karpathy",
        title: "Andrej Karpathy shares insights on building LLMs from scratch and the importance of data quality in AI training pipelines.",
        author: "Andrej Karpathy",
        publishedAt: dayAgo(0, 3),
        summary: {
          en: "Andrej Karpathy discusses the fundamentals of building large language models, emphasizing that neural network architectures are simple but data quality and scale are the real differentiators.",
          zh: "Andrej Karpathy 讨论了构建大语言模型的基础知识，强调神经网络架构本质上很简单，数据质量和规模才是真正的差异化因素。",
        },
        topics: ["llm", "training", "deep-learning"],
        metadata: { handle: "karpathy", priority: "high" },
      },
      {
        source: "twitter",
        sourceId: "tw-ylecun-profile",
        url: "https://x.com/ylecun",
        title: "Yann LeCun argues that self-supervised learning is the key to achieving human-level AI, sharing latest research results from Meta AI.",
        author: "Yann LeCun",
        publishedAt: dayAgo(0, 6),
        summary: {
          en: "Yann LeCun advocates for self-supervised learning as the path to human-level AI, with Meta AI's latest research showing significant improvements on vision benchmarks.",
          zh: "Yann LeCun 倡导自监督学习作为通向人类级别 AI 的路径，Meta AI 的最新研究在视觉基准测试上显示出显著改进。",
        },
        topics: ["research", "computer-vision"],
        metadata: { handle: "ylecun", priority: "high" },
      },
      {
        source: "twitter",
        sourceId: "tw-andrewng-profile",
        url: "https://x.com/AndrewYNg",
        title: "Andrew Ng discusses the growing importance of AI agents in healthcare and announces new AI Fund investments in the space.",
        author: "Andrew Ng",
        publishedAt: dayAgo(0, 9),
        summary: {
          en: "Andrew Ng highlights how AI agents are transforming healthcare faster than expected and shares news about AI Fund's latest investments in medical AI startups.",
          zh: "Andrew Ng 强调 AI 智能体正在以超出预期的速度变革医疗领域，并分享了 AI Fund 对医疗 AI 初创公司的最新投资消息。",
        },
        topics: ["ai-agent", "startup"],
        metadata: { handle: "AndrewYNg", priority: "high" },
      },
      {
        source: "twitter",
        sourceId: "tw-jimfan-profile",
        url: "https://x.com/DrJimFan",
        title: "Jim Fan presents breakthrough results in sim-to-real transfer for robotics foundation models at NVIDIA.",
        author: "Jim Fan",
        publishedAt: dayAgo(1, 2),
        summary: {
          en: "Jim Fan shares results from NVIDIA's robotics research demonstrating that foundation models can achieve reliable zero-shot transfer from simulation to real-world robots.",
          zh: "Jim Fan 分享了 NVIDIA 机器人研究的成果，展示了基础模型能够实现从仿真到真实机器人的可靠零样本迁移。",
        },
        topics: ["robotics", "research"],
        metadata: { handle: "DrJimFan", priority: "high" },
      },
      {
        source: "twitter",
        sourceId: "tw-sama-profile",
        url: "https://x.com/sama",
        title: "Sam Altman shares thoughts on the future of AI development and upcoming OpenAI product announcements.",
        author: "Sam Altman",
        publishedAt: dayAgo(1, 5),
        summary: {
          en: "Sam Altman discusses OpenAI's development roadmap, hinting at new emergent capabilities and upcoming announcements at the developer conference.",
          zh: "Sam Altman 讨论了 OpenAI 的开发路线图，暗示了新的涌现能力以及即将在开发者大会上的发布。",
        },
        topics: ["llm", "product-launch"],
        metadata: { handle: "sama", priority: "high" },
      },
      {
        source: "twitter",
        sourceId: "tw-swyx-profile",
        url: "https://x.com/swyx",
        title: "swyx publishes updated AI Engineering landscape for 2026, highlighting the convergence of RAG, Agents, and Evals as core stack.",
        author: "swyx",
        publishedAt: dayAgo(1, 8),
        summary: {
          en: "swyx observes that the AI engineering stack is stabilizing around RAG, agents, and evaluations as core components, sharing an updated 2026 landscape map.",
          zh: "swyx 观察到 AI 工程技术栈正在围绕 RAG、智能体和评估这三个核心组件趋于稳定，并分享了 2026 年的更新版全景图。",
        },
        topics: ["ai-agent", "rag"],
        metadata: { handle: "swyx", priority: "normal" },
      },
    ],
  },
  {
    source: "youtube",
    items: [
      {
        source: "youtube",
        sourceId: "yt-twomin-channel",
        url: "https://www.youtube.com/@TwoMinutePapers",
        title: "Two Minute Papers: Latest AI Research Breakthroughs in Neural Rendering",
        author: "Two Minute Papers",
        publishedAt: dayAgo(0, 4),
        thumbnailUrl: "https://yt3.googleusercontent.com/ytc/AIdro_kMBGLOEv_U6U1JHxktfhGSMz_mCs22tiVgpjTKJcFxBA=s176-c-k-c0x00ffffff-no-rj",
        summary: {
          en: "Two Minute Papers covers the latest breakthroughs in neural rendering that enable real-time photorealistic scene generation, with implications for game development and VFX.",
          zh: "Two Minute Papers 介绍了神经渲染领域的最新突破，能够实时生成逼真场景，对游戏开发和视觉特效行业有深远影响。",
        },
        topics: ["computer-vision", "research"],
        metadata: { channelId: "UCbfYPyITQ-7l4upoX8nvctg", priority: "high" },
      },
      {
        source: "youtube",
        sourceId: "yt-aiexplained-channel",
        url: "https://www.youtube.com/@AiExplained-official",
        title: "AI Explained: Deep Dive into the Latest Large Language Model Benchmarks",
        author: "AI Explained",
        publishedAt: dayAgo(0, 8),
        thumbnailUrl: "https://yt3.googleusercontent.com/H8JJmGR2MBxFHchEeyA-1MeNPGk2MpNzRsJZ0h7kIaYqgb6VB-9dnHYMFmVjXCnEz3WHUcfpQ=s176-c-k-c0x00ffffff-no-rj",
        summary: {
          en: "AI Explained provides a comprehensive analysis of the latest LLM benchmark results, explaining what the improvements actually mean for real-world applications.",
          zh: "AI Explained 对最新的 LLM 基准测试结果进行了全面分析，解读了这些改进对实际应用的真正意义。",
        },
        topics: ["llm", "research"],
        metadata: { channelId: "UCnOL2j2mU1O6XfHb6yCfMhg", priority: "high" },
      },
      {
        source: "youtube",
        sourceId: "yt-fireship-channel",
        url: "https://www.youtube.com/@Fireship",
        title: "Fireship: Building an Autonomous AI Coding Agent in 100 Lines of Code",
        author: "Fireship",
        publishedAt: dayAgo(1, 1),
        thumbnailUrl: "https://yt3.googleusercontent.com/ytc/AIdro_lGRc-05M2OoE1rFDhisd8kbXUhpFIiRVmO7AN2Wgs5Qg=s176-c-k-c0x00ffffff-no-rj",
        summary: {
          en: "Fireship demonstrates how to build an autonomous coding agent using the latest LLM APIs, showing practical full-stack development with minimal human intervention.",
          zh: "Fireship 演示了如何使用最新的 LLM API 构建自主编程智能体，展示了在最少人工干预下的全栈开发实践。",
        },
        topics: ["ai-agent", "coding"],
        metadata: { channelId: "UCsBjURrPoezykLs9EqgamOA", priority: "normal" },
      },
      {
        source: "youtube",
        sourceId: "yt-yannic-channel",
        url: "https://www.youtube.com/@YannicKilcher",
        title: "Yannic Kilcher: Paper Review - New Architecture Challenging Transformer Dominance",
        author: "Yannic Kilcher",
        publishedAt: dayAgo(1, 6),
        thumbnailUrl: "https://yt3.googleusercontent.com/UFUMjSoLKuaFl34NUfC4gMsYnEcGgRMdPWGl_bPbGOCJ2SFAT5Kg5CW7P-oqUz-2d6T4lB_CYQ=s176-c-k-c0x00ffffff-no-rj",
        summary: {
          en: "Yannic Kilcher reviews a paper proposing a new architecture with linear complexity that could challenge transformer dominance, enabling much longer context windows.",
          zh: "Yannic Kilcher 深入解读了一篇提出线性复杂度新架构的论文，该架构有望挑战 Transformer 的主导地位。",
        },
        topics: ["research"],
        metadata: { channelId: "UCZHmQk67mSJgfCCTn7xBfew", priority: "high" },
      },
      {
        source: "youtube",
        sourceId: "yt-berman-channel",
        url: "https://www.youtube.com/@MatthewBerman",
        title: "Matthew Berman: Top AI Tools and Apps Review for 2026",
        author: "Matthew Berman",
        publishedAt: dayAgo(2, 3),
        thumbnailUrl: "https://yt3.googleusercontent.com/IdpCMZbOXwGNjcwQh5kYMqlJ-kgfFHpVmhRTVMih5n7Dv3TUmRqGnYSp9JasnKxlChSqtL1p=s176-c-k-c0x00ffffff-no-rj",
        summary: {
          en: "Matthew Berman reviews the top AI-powered productivity tools of 2026, comparing their capabilities and pricing for developers and content creators.",
          zh: "Matthew Berman 评测了 2026 年最佳 AI 生产力工具，比较了它们面向开发者和内容创作者的功能和定价。",
        },
        topics: ["product-launch"],
        metadata: { channelId: "UCWN3xxRkmTPphYm3Efxe0OQ", priority: "high" },
      },
    ],
  },
  {
    source: "podcast",
    items: [
      {
        source: "podcast",
        sourceId: "pod-lexfridman",
        url: "https://lexfridman.com/podcast/",
        title: "Lex Fridman Podcast - Deep conversations on AI, consciousness, and the future of intelligence",
        author: "Lex Fridman Podcast",
        publishedAt: dayAgo(0, 10),
        summary: {
          en: "Lex Fridman's latest episode features a deep conversation about the future trajectory of artificial intelligence, alignment research, and the path to safe superintelligence.",
          zh: "Lex Fridman 最新一期播客进行了关于人工智能未来方向、对齐研究以及通向安全超级智能之路的深入对话。",
        },
        topics: ["research"],
        metadata: { duration: "3:15:00", priority: "high" },
      },
      {
        source: "podcast",
        sourceId: "pod-latentspace",
        url: "https://www.latent.space/podcast",
        title: "Latent Space Podcast: The State of AI Agents in Production",
        author: "Latent Space",
        publishedAt: dayAgo(1, 4),
        summary: {
          en: "Latent Space hosts discuss the current state of AI agents in production environments, covering common failure modes, evaluation strategies, and emerging best practices.",
          zh: "Latent Space 主持人讨论了 AI 智能体在生产环境中的现状，涵盖常见失败模式、评估策略和新兴最佳实践。",
        },
        topics: ["ai-agent", "coding"],
        metadata: { duration: "1:45:00", priority: "high" },
      },
      {
        source: "podcast",
        sourceId: "pod-practicalai",
        url: "https://changelog.com/practicalai",
        title: "Practical AI: Fine-tuning LLMs for Enterprise - Real-World Lessons",
        author: "Practical AI",
        publishedAt: dayAgo(2, 2),
        summary: {
          en: "The Practical AI team discusses real-world lessons from fine-tuning LLMs for enterprise use cases, including data preparation, evaluation metrics, and cost optimization.",
          zh: "Practical AI 团队讨论了为企业场景微调 LLM 的实战经验，包括数据准备、评估指标和成本优化策略。",
        },
        topics: ["llm", "training"],
        metadata: { duration: "1:20:00", priority: "normal" },
      },
    ],
  },
  {
    source: "github",
    items: [
      {
        source: "github",
        sourceId: "gh-langchain-releases",
        url: "https://github.com/langchain-ai/langchain/releases",
        title: "langchain-ai/langchain: Latest release with native async support and simplified API",
        author: "langchain-ai",
        publishedAt: dayAgo(0, 2),
        summary: {
          en: "LangChain's latest release introduces native async support, improved memory management, and a simplified API surface with documented migration guide.",
          zh: "LangChain 最新版本引入了原生异步支持、改进的内存管理和简化的 API 接口，并附带了迁移指南。",
        },
        topics: ["open-source", "ai-agent"],
        metadata: { type: "release", repo: "langchain-ai/langchain", stars: 95000 },
      },
      {
        source: "github",
        sourceId: "gh-ollama-releases",
        url: "https://github.com/ollama/ollama/releases",
        title: "ollama/ollama: New release with vision model support and faster inference",
        author: "ollama",
        publishedAt: dayAgo(0, 7),
        summary: {
          en: "Ollama's latest release adds native vision model support and achieves significant inference speed improvements through optimized CUDA kernels.",
          zh: "Ollama 最新版本新增了原生视觉模型支持，并通过优化 CUDA 内核实现了显著的推理速度提升。",
        },
        topics: ["inference", "open-source"],
        metadata: { type: "release", repo: "ollama/ollama", stars: 120000 },
      },
      {
        source: "github",
        sourceId: "gh-vllm-releases",
        url: "https://github.com/vllm-project/vllm/releases",
        title: "vllm-project/vllm: Speculative decoding and multi-node inference support",
        author: "vllm-project",
        publishedAt: dayAgo(1, 9),
        summary: {
          en: "vLLM introduces speculative decoding for higher throughput and multi-node inference support for running models across distributed GPU clusters.",
          zh: "vLLM 引入了投机解码技术以提高吞吐量，并支持多节点推理以在分布式 GPU 集群上运行模型。",
        },
        topics: ["inference", "open-source"],
        metadata: { type: "release", repo: "vllm-project/vllm", stars: 42000 },
      },
      {
        source: "github",
        sourceId: "gh-dify-releases",
        url: "https://github.com/langgenius/dify/releases",
        title: "langgenius/dify: LLM app development platform with workflow orchestration updates",
        author: "langgenius",
        publishedAt: dayAgo(1, 0),
        summary: {
          en: "Dify releases updates to its LLM application development platform, featuring improved workflow orchestration, RAG pipeline enhancements, and new agent capabilities.",
          zh: "Dify 发布了其 LLM 应用开发平台的更新，包括改进的工作流编排、RAG 管道增强和新的智能体功能。",
        },
        topics: ["ai-agent", "open-source", "rag"],
        metadata: { type: "release", repo: "langgenius/dify", stars: 55000 },
      },
      {
        source: "github",
        sourceId: "gh-transformers-releases",
        url: "https://github.com/huggingface/transformers/releases",
        title: "huggingface/transformers: New model architectures and training optimizations",
        author: "huggingface",
        publishedAt: dayAgo(2, 5),
        summary: {
          en: "Hugging Face Transformers adds support for the latest model architectures with training optimizations and expanded multimodal capabilities.",
          zh: "Hugging Face Transformers 新增了对最新模型架构的支持，提供了训练优化和扩展的多模态能力。",
        },
        topics: ["open-source", "multimodal", "training"],
        metadata: { type: "release", repo: "huggingface/transformers", stars: 138000 },
      },
    ],
  },
];

function generateSeedData() {
  console.log("=== Seeding sample data (real URLs) ===");
  fs.mkdirSync(FEED_DIR, { recursive: true });

  const dayMap = new Map<string, ContentItem[]>();
  for (const group of sampleData) {
    for (const rawItem of group.items) {
      const date = rawItem.publishedAt.split("T")[0];
      const item: ContentItem = {
        ...rawItem,
        id: makeId(rawItem.source, rawItem.sourceId),
        fetchedAt: new Date().toISOString(),
      };
      if (!dayMap.has(date)) dayMap.set(date, []);
      dayMap.get(date)!.push(item);
    }
  }

  const index: DayMeta[] = [];
  for (const [date, items] of dayMap) {
    const sorted = items.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
    const feedDay: FeedDay = { date, itemCount: sorted.length, items: sorted };
    fs.writeFileSync(path.join(FEED_DIR, `${date}.json`), JSON.stringify(feedDay, null, 2));

    const sourceCounts: Record<Source, number> = { twitter: 0, youtube: 0, podcast: 0, github: 0 };
    for (const item of sorted) sourceCounts[item.source]++;
    index.push({ date, itemCount: sorted.length, sources: sourceCounts });
    console.log(`  ${date}: ${sorted.length} items`);
  }

  index.sort((a, b) => b.date.localeCompare(a.date));
  fs.writeFileSync(path.join(DATA_DIR, "index.json"), JSON.stringify(index, null, 2));

  const allSources: Source[] = ["twitter", "youtube", "podcast", "github"];
  const sourceCounts: Record<Source, number> = { twitter: 0, youtube: 0, podcast: 0, github: 0 };
  let totalItems = 0;
  for (const day of index) {
    totalItems += day.itemCount;
    for (const src of allSources) sourceCounts[src] += day.sources[src] || 0;
  }

  const topicCounts: Record<string, number> = {};
  for (const [, items] of dayMap) {
    for (const item of items) {
      for (const topic of item.topics) {
        topicCounts[topic] = (topicCounts[topic] || 0) + 1;
      }
    }
  }

  const stats: Stats = {
    totalItems,
    totalDays: index.length,
    sourceCounts,
    topTopics: Object.entries(topicCounts)
      .map(([topic, count]) => ({ topic, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15),
    dailyVolume: index
      .map((d) => ({
        date: d.date,
        twitter: d.sources.twitter || 0,
        youtube: d.sources.youtube || 0,
        podcast: d.sources.podcast || 0,
        github: d.sources.github || 0,
      }))
      .sort((a, b) => a.date.localeCompare(b.date)),
    lastUpdated: new Date().toISOString(),
  };

  fs.writeFileSync(path.join(DATA_DIR, "stats.json"), JSON.stringify(stats, null, 2));
  console.log(`\nSeeded ${totalItems} items across ${index.length} days`);
  console.log("All URLs point to real pages (profiles, channels, release pages).");
  console.log("=== Done ===");
}

generateSeedData();
