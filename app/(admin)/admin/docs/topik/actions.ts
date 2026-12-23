"use server";

import { revalidatePath } from "next/cache";
import { GoogleGenAI, Type } from "@google/genai";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireAdminSession } from "@/lib/auth/require-admin";
import { topicCategories } from "@/config/admin-topics";
import {
  getTopicCategoriesWithStatus,
  type TopicCategoryWithStatus,
} from "@/lib/topics";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const generateTopicsSchema = z.object({
  category: z.string().trim().min(2).max(120),
  mode: z.enum(["append", "replace"]),
  count: z.number().int().min(5).max(20).optional(),
});

function sanitizeTopicText(value: string): string {
  return value
    .replace(/\u2014/g, " - ")
    .replace(/\bberbantuan\s+AI\b/gi, "dengan AI")
    .replace(/\bsekadar\b|\bsekedar\b/gi, "hanya")
    .replace(/\bUMKM\b/gi, "Bisnis & Brand")
    .replace(/\s+/g, " ")
    .trim();
}

function parseJsonResponse<T>(rawText: string): T {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  const candidate =
    firstBrace !== -1 && lastBrace > firstBrace
      ? cleaned.slice(firstBrace, lastBrace + 1)
      : cleaned;
  return JSON.parse(candidate) as T;
}

export async function generateCategoryTopicsAction(input: {
  category: string;
  mode: "append" | "replace";
  count?: number;
}): Promise<{
  success: boolean;
  error?: string;
  addedCount?: number;
  categories?: TopicCategoryWithStatus[];
}> {
  try {
    await requireAdminSession();

    const parsed = generateTopicsSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Parameter generate topik tidak valid.",
      };
    }

    if (!process.env.GOOGLE_API_KEY) {
      return {
        success: false,
        error: "GOOGLE_API_KEY belum dikonfigurasi pada environment variables.",
      };
    }

    const { category, mode } = parsed.data;
    const targetCount = parsed.data.count ?? (mode === "replace" ? 15 : 10);

    const presetGroup = topicCategories.find((c) => c.name === category);
    if (!presetGroup) {
      return { success: false, error: "Kategori topik tidak ditemukan." };
    }

    const [existingPosts, existingCategoryTopics] = await Promise.all([
      prisma.post.findMany({
        select: { title: true },
        orderBy: { createdAt: "desc" },
        take: 120,
      }),
      prisma.topicIdea.findMany({
        where: { category },
        select: { title: true, sortOrder: true },
        orderBy: { sortOrder: "asc" },
      }),
    ]);

    const avoidList = Array.from(
      new Set([
        ...existingPosts.map((p) => p.title.trim()),
        ...existingCategoryTopics.map((t) => t.title.trim()),
      ])
    )
      .filter(Boolean)
      .slice(0, 80);

    const prompt = `Anda adalah senior SEO & GEO content strategist berbahasa Indonesia untuk RidleyLab (AI & Digital Systems Lab untuk Bisnis & Brand di Indonesia).
Layanan RidleyLab meliputi:
1. In-House Training & Online/Offline Mentoring AI untuk tim bisnis & perusahaan (termasuk Produksi Visual & Video dengan AI, SOP delegasi tim, dan Pengantar Meta & TikTok Ads untuk Percepat Jangkauan), serta Online Course dasar Rp199.000.
2. Pembuatan Website SEO, GEO (Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek, dan Perplexity) & AI-CMS.
3. Custom Web & Mobile App (Non-AI maupun Agentic AI & WhatsApp Cloud API).

Tugas Anda:
Buat tepat ${targetCount} ide judul artikel blog SEO yang SEGAR, SPESIFIK, dan bernilai komersial tinggi untuk kategori: "${category}".

Aturan WAJIB:
1. Semua judul dalam Bahasa Indonesia natural, lugas, dan menarik diklik oleh pemilik bisnis, brand, HRD, atau manajer marketing.
2. JANGAN mengulang, memparafrase, atau mirip dengan daftar judul yang sudah ada di bawah ini.
3. DILARANG memakai kata "UMKM", "sekadar", "sekedar", "berbantuan AI", atau tanda pisah em dash (—). Gunakan "bisnis & brand", "perusahaan", "dengan AI", atau "berbasis AI".
4. Variasikan sudut pandang: panduan praktis, estimasi biaya/ROI, studi kasus, perbandingan solusi, checklist keputusan, dan kesalahan umum yang harus dihindari.

JUDUL YANG HARUS DIHINDARI (sudah dipakai atau sudah ada di daftar):
${avoidList.map((title) => `- ${title}`).join("\n") || "- (belum ada)"}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topics: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["topics"],
        },
      },
    });

    const rawText = response.text;
    if (!rawText) {
      return { success: false, error: "AI tidak mengembalikan daftar topik." };
    }

    const parsedAi = parseJsonResponse<{ topics?: unknown[] }>(rawText);
    const existingSet = new Set(avoidList.map((t) => t.toLowerCase()));
    const freshTopics: string[] = [];

    if (Array.isArray(parsedAi.topics)) {
      for (const rawItem of parsedAi.topics) {
        if (typeof rawItem !== "string") continue;
        const cleaned = sanitizeTopicText(rawItem);
        if (cleaned.length < 10) continue;
        const key = cleaned.toLowerCase();
        if (existingSet.has(key)) continue;
        existingSet.add(key);
        freshTopics.push(cleaned);
      }
    }

    if (freshTopics.length === 0) {
      return {
        success: false,
        error: "AI tidak menghasilkan ide baru yang berbeda. Silakan coba lagi.",
      };
    }

    const defaultCta = presetGroup.defaultCta ?? null;

    if (mode === "replace") {
      await prisma.$transaction(async (tx) => {
        await tx.topicIdea.deleteMany({ where: { category } });
        await tx.topicIdea.createMany({
          data: freshTopics.map((title, idx) => ({
            category,
            title,
            defaultCta,
            source: "ai",
            sortOrder: idx,
          })),
        });
      });
    } else {
      const minSortOrder =
        existingCategoryTopics.length > 0
          ? Math.min(...existingCategoryTopics.map((t) => t.sortOrder))
          : 0;
      const startOrder = minSortOrder - freshTopics.length;

      await prisma.topicIdea.createMany({
        data: freshTopics.map((title, idx) => ({
          category,
          title,
          defaultCta,
          source: "ai",
          sortOrder: startOrder + idx,
        })),
      });
    }

    revalidatePath("/admin/docs/topik");
    const freshData = await getTopicCategoriesWithStatus();

    return {
      success: true,
      addedCount: freshTopics.length,
      categories: freshData.categories,
    };
  } catch (error: unknown) {
    console.error("Generate category topics error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Gagal membuat ide topik dengan AI.";
    return { success: false, error: message };
  }
}

export async function deleteTopicIdeaAction(id: string): Promise<{
  success: boolean;
  error?: string;
  categories?: TopicCategoryWithStatus[];
}> {
  try {
    await requireAdminSession();

    if (!id || id.startsWith("preset-")) {
      return { success: false, error: "ID topik tidak valid." };
    }

    await prisma.topicIdea.delete({ where: { id } });
    revalidatePath("/admin/docs/topik");
    const freshData = await getTopicCategoriesWithStatus();
    return { success: true, categories: freshData.categories };
  } catch (error: unknown) {
    console.error("Delete topic idea error:", error);
    const message =
      error instanceof Error ? error.message : "Gagal menghapus ide topik.";
    return { success: false, error: message };
  }
}

export async function resetCategoryTopicsAction(category: string): Promise<{
  success: boolean;
  error?: string;
  categories?: TopicCategoryWithStatus[];
}> {
  try {
    await requireAdminSession();

    const presetGroup = topicCategories.find((c) => c.name === category);
    if (!presetGroup) {
      return { success: false, error: "Kategori topik tidak ditemukan." };
    }

    await prisma.$transaction(async (tx) => {
      await tx.topicIdea.deleteMany({ where: { category } });
      await tx.topicIdea.createMany({
        data: presetGroup.topics.map((title, idx) => ({
          category,
          title,
          defaultCta: presetGroup.defaultCta ?? null,
          source: "preset",
          sortOrder: idx,
        })),
      });
    });

    revalidatePath("/admin/docs/topik");
    const freshData = await getTopicCategoriesWithStatus();
    return { success: true, categories: freshData.categories };
  } catch (error: unknown) {
    console.error("Reset category topics error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Gagal mereset ide topik ke bawaan.";
    return { success: false, error: message };
  }
}
