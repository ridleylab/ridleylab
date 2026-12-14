"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireAdminSession } from "@/lib/auth/require-admin";
import { locations } from "@/config/locations";

const galleryItemSchema = z.object({
  src: z.string().trim().min(1).max(1000),
  title: z.string().trim().max(160).optional().default(""),
  caption: z.string().trim().max(300).optional().default(""),
  module: z.string().trim().max(60).optional().default(""),
});

const portfolioInputSchema = z.object({
  id: z.string().trim().optional(),
  type: z.enum(["mentoring", "website", "app"]),
  name: z
    .string()
    .trim()
    .min(2, "Nama klien / proyek minimal 2 karakter.")
    .max(160, "Nama klien maksimal 160 karakter."),
  slug: z.string().trim().max(180).optional().default(""),
  category: z
    .string()
    .trim()
    .min(2, "Kategori / industri wajib diisi.")
    .max(120),
  businessType: z.string().trim().max(140).optional().default(""),
  location: z.string().trim().max(120).optional().default("Indonesia"),
  program: z.string().trim().max(160).optional().default(""),
  period: z.string().trim().max(120).optional().default(""),
  image: z.string().trim().max(1000).optional().default(""),
  imageAlt: z.string().trim().max(240).optional().default(""),
  resultMetric: z.string().trim().max(160).optional().default(""),
  details: z
    .string()
    .trim()
    .min(10, "Deskripsi / ringkasan minimal 10 karakter.")
    .max(1500),
  highlights: z
    .array(z.string().trim().min(2).max(260))
    .max(10)
    .optional()
    .default([]),
  domain: z.string().trim().max(180).optional().default(""),
  websiteUrl: z.string().trim().max(500).optional().default(""),
  videoUrl: z.string().trim().max(500).optional().default(""),
  badgeLabel: z.string().trim().max(80).optional().default(""),
  gallery: z.array(galleryItemSchema).max(30).optional(),
  sortOrder: z.number().int().min(0).max(9999).optional().default(0),
  published: z.boolean().optional().default(true),
});

export type PortfolioInput = z.input<typeof portfolioInputSchema>;

function cleanSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeDomain(value: string): string {
  return value
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/.*$/, "")
    .toLowerCase();
}

function normalizeWebsiteUrl(urlValue: string, domainValue: string): string {
  const trimmed = urlValue.trim();
  if (!trimmed && domainValue) {
    return `https://${domainValue}/`;
  }
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function revalidatePortfolioPaths() {
  revalidatePath("/admin/portfolio");
  revalidatePath("/admin/portfolio/pelatihan-ai");
  revalidatePath("/admin/portfolio/offline-mentoring");
  revalidatePath("/admin/portfolio/online-mentoring");
  revalidatePath("/admin/portfolio/website-seo");
  revalidatePath("/admin/portfolio/custom-app");
  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath("/portfolio");
  revalidatePath("/services/website-seo");
  revalidatePath("/services/custom-app");
  revalidatePath("/services/online-mentoring");
  revalidatePath("/services/offline-mentoring");
  revalidatePath("/llms.txt");
  for (const loc of locations) {
    revalidatePath(`/lokasi/${loc.slug}`);
  }
}

export async function savePortfolioAction(input: PortfolioInput) {
  try {
    await requireAdminSession();

    const parsed = portfolioInputSchema.safeParse(input);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return {
        success: false,
        error: firstIssue?.message || "Data portofolio tidak valid.",
      };
    }

    const data = parsed.data;
    const finalSlug = cleanSlug(data.slug || data.name);
    if (!finalSlug || finalSlug.length < 2) {
      return {
        success: false,
        error: "Slug tidak valid. Gunakan huruf atau angka.",
      };
    }

    const cleanedHighlights = data.highlights
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const normalizedDomain =
      data.type === "website" ? normalizeDomain(data.domain) : "";
    const normalizedUrl =
      data.type === "website"
        ? normalizeWebsiteUrl(data.websiteUrl, normalizedDomain)
        : data.type === "app" && data.websiteUrl.trim()
          ? normalizeWebsiteUrl(data.websiteUrl, "")
          : "";

    if (data.type === "website" && !normalizedDomain && !normalizedUrl) {
      return {
        success: false,
        error: "Domain atau URL live wajib diisi untuk portofolio website.",
      };
    }

    const existingBySlug = await prisma.portfolio.findUnique({
      where: { slug: finalSlug },
      select: { id: true },
    });

    if (existingBySlug && existingBySlug.id !== data.id) {
      return {
        success: false,
        error: `Slug "${finalSlug}" sudah digunakan oleh item lain.`,
      };
    }

    const defaultProgram =
      data.type === "website"
        ? "Website SEO, GEO & AI-CMS"
        : data.type === "app"
          ? "Custom Web & Mobile App"
          : "";
    const defaultPeriod =
      data.type === "website" || data.type === "app" ? "Live Production" : "";

    const cleanedGallery = data.gallery?.map((item) => ({
      src: item.src,
      title: item.title || data.name,
      ...(item.caption ? { caption: item.caption } : {}),
      ...(item.module ? { module: item.module } : {}),
    }));

    const payload = {
      slug: finalSlug,
      type: data.type,
      name: data.name,
      category: data.category,
      businessType: data.businessType || data.category,
      location: data.location || "Indonesia",
      program: data.program || defaultProgram,
      period: data.period || defaultPeriod,
      image: data.image,
      imageAlt: data.imageAlt || `${data.name} - ${data.category}`,
      resultMetric: data.resultMetric,
      details: data.details,
      highlights: cleanedHighlights,
      domain: data.type === "website" ? normalizedDomain || null : null,
      websiteUrl:
        data.type === "website" || data.type === "app"
          ? normalizedUrl || null
          : null,
      videoUrl:
        data.type === "app" ? data.videoUrl.trim() || null : null,
      badgeLabel: data.badgeLabel.trim() || null,
      ...(cleanedGallery !== undefined ? { galleryJson: cleanedGallery } : {}),
      sortOrder: data.sortOrder,
      published: data.published,
    };

    const record = data.id
      ? await prisma.portfolio.update({
          where: { id: data.id },
          data: payload,
        })
      : await prisma.portfolio.create({
          data: payload,
        });

    revalidatePortfolioPaths();
    return { success: true, id: record.id };
  } catch (error: unknown) {
    console.error("Save portfolio error:", error);
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        error: "Slug portofolio sudah digunakan. Gunakan slug yang berbeda.",
      };
    }
    const message =
      error instanceof Error ? error.message : "Gagal menyimpan portofolio.";
    return { success: false, error: message };
  }
}

export async function togglePortfolioPublishAction(
  id: string,
  published: boolean
) {
  try {
    await requireAdminSession();

    await prisma.portfolio.update({
      where: { id },
      data: { published },
    });

    revalidatePortfolioPaths();
    return { success: true };
  } catch (error: unknown) {
    console.error("Toggle portfolio publish error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Gagal mengubah status publikasi.";
    return { success: false, error: message };
  }
}

export async function deletePortfolioAction(id: string) {
  try {
    await requireAdminSession();

    await prisma.portfolio.delete({
      where: { id },
    });

    revalidatePortfolioPaths();
    return { success: true };
  } catch (error: unknown) {
    console.error("Delete portfolio error:", error);
    const message =
      error instanceof Error ? error.message : "Gagal menghapus portofolio.";
    return { success: false, error: message };
  }
}
