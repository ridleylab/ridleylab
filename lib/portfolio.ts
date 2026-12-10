import { prisma } from "@/lib/db/prisma";
import {
  appPortfolioItems,
  portfolioItems,
  websitePortfolioItems,
  type AppPortfolioGalleryItem,
  type AppPortfolioItem,
  type PortfolioItem,
  type WebsitePortfolioItem,
} from "@/config/portfolio";

export type PortfolioKind = "mentoring" | "website" | "app";

export interface AdminPortfolioRecord {
  id: string;
  slug: string;
  type: PortfolioKind;
  name: string;
  category: string;
  businessType: string;
  location: string;
  program: string;
  period: string;
  image: string;
  imageAlt: string;
  resultMetric: string;
  details: string;
  highlights: string[];
  domain: string;
  websiteUrl: string;
  videoUrl: string;
  badgeLabel: string;
  gallery: AppPortfolioGalleryItem[];
  sortOrder: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export function parseHighlights(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter((item) => item.length > 0);
}

export function parseGallery(value: unknown): AppPortfolioGalleryItem[] {
  if (!Array.isArray(value)) return [];
  const items: AppPortfolioGalleryItem[] = [];
  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const obj = raw as Record<string, unknown>;
    const src = typeof obj.src === "string" ? obj.src.trim() : "";
    if (!src) continue;
    const title = typeof obj.title === "string" ? obj.title.trim() : "";
    const caption = typeof obj.caption === "string" ? obj.caption.trim() : "";
    const mod = typeof obj.module === "string" ? obj.module.trim() : "";
    items.push({
      src,
      title: title || "Screenshot Modul",
      ...(caption ? { caption } : {}),
      ...(mod ? { module: mod } : {}),
    });
  }
  return items;
}

function normalizePortfolioKind(value: string): PortfolioKind {
  if (value === "website") return "website";
  if (value === "app") return "app";
  return "mentoring";
}

export async function getMentoringPortfolios(): Promise<PortfolioItem[]> {
  try {
    const totalCount = await prisma.portfolio.count({
      where: { type: "mentoring" },
    });

    if (totalCount === 0) {
      return portfolioItems;
    }

    const rows = await prisma.portfolio.findMany({
      where: { type: "mentoring", published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });

    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      category: row.category,
      businessType: row.businessType || row.category,
      location: row.location || "Indonesia",
      program: row.program,
      period: row.period,
      image: row.image || "/images/portfolio/pelatihan-akara.png",
      imageAlt: row.imageAlt || row.name,
      resultMetric: row.resultMetric,
      mentoringDetails: row.details,
      highlights: parseHighlights(row.highlights),
    }));
  } catch (error) {
    console.error("Failed to fetch mentoring portfolios from DB:", error);
    return portfolioItems;
  }
}

export async function getWebsitePortfolios(): Promise<WebsitePortfolioItem[]> {
  try {
    const totalCount = await prisma.portfolio.count({
      where: { type: "website" },
    });

    if (totalCount === 0) {
      return websitePortfolioItems;
    }

    const rows = await prisma.portfolio.findMany({
      where: { type: "website", published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });

    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      domain: row.domain || "",
      url:
        row.websiteUrl ||
        (row.domain ? `https://${row.domain}/` : "https://ridleylab.com/"),
      industry: row.category,
      location: row.location || "Indonesia",
      summary: row.details,
      highlights: parseHighlights(row.highlights),
      screenshot: row.image || undefined,
    }));
  } catch (error) {
    console.error("Failed to fetch website portfolios from DB:", error);
    return websitePortfolioItems;
  }
}

export async function getAppPortfolios(): Promise<AppPortfolioItem[]> {
  try {
    const totalCount = await prisma.portfolio.count({
      where: { type: "app" },
    });

    if (totalCount === 0) {
      return appPortfolioItems;
    }

    const rows = await prisma.portfolio.findMany({
      where: { type: "app", published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });

    return rows.map((row) => {
      const parsedGallery = parseGallery(row.galleryJson);
      const fallbackImage =
        row.image ||
        parsedGallery[0]?.src ||
        "/images/portfolio/citilex-app/00-salesmodule-wa-cloud-ai-agent.png";

      return {
        id: row.id,
        slug: row.slug,
        name: row.name,
        industry: row.category,
        location: row.location || "Indonesia",
        badgeLabel: row.badgeLabel || "Custom System",
        program: row.program || "Custom Web & Mobile App",
        period: row.period || "Live Production",
        image: fallbackImage,
        imageAlt: row.imageAlt || `Tampilan aplikasi ${row.name}`,
        resultMetric: row.resultMetric,
        summary: row.details,
        highlights: parseHighlights(row.highlights),
        videoUrl: row.videoUrl || undefined,
        websiteUrl: row.websiteUrl || undefined,
        gallery:
          parsedGallery.length > 0
            ? parsedGallery
            : [{ src: fallbackImage, title: row.name }],
      };
    });
  } catch (error) {
    console.error("Failed to fetch app portfolios from DB:", error);
    return appPortfolioItems;
  }
}

export async function getAllAdminPortfolios(): Promise<AdminPortfolioRecord[]> {
  try {
    const rows = await prisma.portfolio.findMany({
      orderBy: [{ type: "asc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    });

    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      type: normalizePortfolioKind(row.type),
      name: row.name,
      category: row.category,
      businessType: row.businessType,
      location: row.location,
      program: row.program,
      period: row.period,
      image: row.image,
      imageAlt: row.imageAlt,
      resultMetric: row.resultMetric,
      details: row.details,
      highlights: parseHighlights(row.highlights),
      domain: row.domain || "",
      websiteUrl: row.websiteUrl || "",
      videoUrl: row.videoUrl || "",
      badgeLabel: row.badgeLabel || "",
      gallery: parseGallery(row.galleryJson),
      sortOrder: row.sortOrder,
      published: row.published,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    }));
  } catch (error) {
    console.error("Failed to fetch admin portfolios from DB:", error);
    return [];
  }
}
