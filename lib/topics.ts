import { prisma } from "@/lib/db/prisma";
import { topicCategories } from "@/config/admin-topics";

export interface MatchedPostRef {
  slug: string;
  title: string;
  draft: boolean;
}

export interface TopicIdeaItem {
  id: string;
  category: string;
  title: string;
  defaultCta?: string;
  source: "preset" | "ai";
  matchedPost?: MatchedPostRef;
}

export interface TopicCategoryWithStatus {
  name: string;
  defaultCta?: string;
  topics: TopicIdeaItem[];
  usedCount: number;
  hasAiTopics: boolean;
  presetCount: number;
}

export interface TopicsOverviewData {
  categories: TopicCategoryWithStatus[];
  totalTopics: number;
  usedTopics: number;
  availableTopics: number;
}

const STOPWORDS = new Set([
  "cara",
  "untuk",
  "yang",
  "dan",
  "di",
  "ke",
  "dari",
  "dengan",
  "pada",
  "dalam",
  "bagi",
  "agar",
  "atau",
  "ini",
  "itu",
  "apa",
  "mengapa",
  "kenapa",
  "kapan",
  "berapa",
  "bagaimana",
  "membuat",
  "memakai",
  "menggunakan",
  "bantu",
  "membantu",
  "bantuan",
  "anda",
  "kita",
  "kami",
  "bisa",
  "harus",
  "lebih",
  "tanpa",
  "tentang",
  "bisnis",
  "brand",
  "perusahaan",
  "panduan",
  "tips",
  "langkah",
  "2025",
  "2026",
  "2027",
  "the",
  "and",
  "for",
  "with",
]);

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toSlugKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function getMeaningfulTokens(value: string): string[] {
  return Array.from(
    new Set(
      normalizeText(value)
        .split(" ")
        .filter((token) => token.length >= 2 && !STOPWORDS.has(token))
    )
  );
}

export function matchTopicToPost(
  topicTitle: string,
  posts: MatchedPostRef[]
): MatchedPostRef | undefined {
  const normTopic = normalizeText(topicTitle);
  const topicSlug = toSlugKey(topicTitle);
  const topicTokens = getMeaningfulTokens(topicTitle);

  let bestMatch: MatchedPostRef | undefined;
  let bestScore = 0;

  for (const post of posts) {
    const normTitle = normalizeText(post.title);
    const postSlug = post.slug.toLowerCase().trim();

    // 1. Exact title or slug match
    if (normTitle === normTopic || (topicSlug && postSlug === topicSlug)) {
      if (!post.draft) return post;
      bestMatch = post;
      bestScore = 2;
      continue;
    }

    // 2. Meaningful token overlap across title + slug
    if (topicTokens.length === 0) continue;
    const postTokenSet = new Set(
      getMeaningfulTokens(`${post.title} ${post.slug.replace(/-/g, " ")}`)
    );
    let overlapCount = 0;
    for (const tok of topicTokens) {
      if (postTokenSet.has(tok)) overlapCount += 1;
    }

    const ratio = overlapCount / topicTokens.length;
    const minRequired = topicTokens.length <= 3 ? 2 : 3;
    const isMatch = overlapCount >= minRequired && ratio >= 0.6;

    if (isMatch) {
      const score = ratio + (post.draft ? 0 : 0.15);
      if (score > bestScore) {
        bestScore = score;
        bestMatch = post;
      }
    }
  }

  return bestMatch;
}

export async function seedPresetTopicsIfEmpty(): Promise<void> {
  const existingCount = await prisma.topicIdea.count();
  if (existingCount > 0) return;

  const rows: Array<{
    category: string;
    title: string;
    defaultCta: string | null;
    source: string;
    sortOrder: number;
  }> = [];

  for (const group of topicCategories) {
    group.topics.forEach((title, idx) => {
      rows.push({
        category: group.name,
        title,
        defaultCta: group.defaultCta ?? null,
        source: "preset",
        sortOrder: idx,
      });
    });
  }

  if (rows.length > 0) {
    await prisma.topicIdea.createMany({ data: rows });
  }
}

export async function getTopicCategoriesWithStatus(): Promise<TopicsOverviewData> {
  let ideaRows: Array<{
    id: string;
    category: string;
    title: string;
    defaultCta: string | null;
    source: string;
    sortOrder: number;
  }> = [];
  let postRows: MatchedPostRef[] = [];

  try {
    await seedPresetTopicsIfEmpty();
    [ideaRows, postRows] = await Promise.all([
      prisma.topicIdea.findMany({
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        select: {
          id: true,
          category: true,
          title: true,
          defaultCta: true,
          source: true,
          sortOrder: true,
        },
      }),
      prisma.post.findMany({
        orderBy: [{ draft: "asc" }, { updatedAt: "desc" }],
        select: {
          slug: true,
          title: true,
          draft: true,
        },
      }),
    ]);
  } catch (error) {
    console.error("Failed to fetch topics from DB, falling back to presets:", error);
    const fallbackCategories: TopicCategoryWithStatus[] = topicCategories.map(
      (group) => ({
        name: group.name,
        defaultCta: group.defaultCta,
        topics: group.topics.map((title, idx) => ({
          id: `preset-${group.name}-${idx}`,
          category: group.name,
          title,
          defaultCta: group.defaultCta,
          source: "preset" as const,
        })),
        usedCount: 0,
        hasAiTopics: false,
        presetCount: group.topics.length,
      })
    );
    const total = fallbackCategories.reduce((sum, c) => sum + c.topics.length, 0);
    return {
      categories: fallbackCategories,
      totalTopics: total,
      usedTopics: 0,
      availableTopics: total,
    };
  }

  const grouped = new Map<string, TopicIdeaItem[]>();
  for (const row of ideaRows) {
    const matchedPost = matchTopicToPost(row.title, postRows);
    const list = grouped.get(row.category) ?? [];
    list.push({
      id: row.id,
      category: row.category,
      title: row.title,
      defaultCta: row.defaultCta ?? undefined,
      source: row.source === "ai" ? "ai" : "preset",
      matchedPost,
    });
    grouped.set(row.category, list);
  }

  const categories: TopicCategoryWithStatus[] = topicCategories.map((preset) => {
    const items = grouped.get(preset.name) ?? [];
    const usedCount = items.filter((item) => Boolean(item.matchedPost)).length;
    const hasAiTopics = items.some((item) => item.source === "ai");
    return {
      name: preset.name,
      defaultCta: preset.defaultCta,
      topics: items,
      usedCount,
      hasAiTopics,
      presetCount: preset.topics.length,
    };
  });

  const totalTopics = categories.reduce((sum, c) => sum + c.topics.length, 0);
  const usedTopics = categories.reduce((sum, c) => sum + c.usedCount, 0);

  return {
    categories,
    totalTopics,
    usedTopics,
    availableTopics: Math.max(0, totalTopics - usedTopics),
  };
}
