import { prisma } from "@/lib/db/prisma";
import {
  portfolioItems,
  websitePortfolioItems,
  type PortfolioItem,
  type WebsitePortfolioItem,
} from "@/config/portfolio";

export type PortfolioKind = "mentoring" | "website";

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

function normalizePortfolioKind(value: string): PortfolioKind {
  return value === "website" ? "website" : "mentoring";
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
