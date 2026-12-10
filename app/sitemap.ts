import { MetadataRoute } from "next";
import { getAllPosts, getCategoryList } from "@/lib/posts";
import { siteConfig } from "@/config/site";
import { customAppService, programs, websiteSeoService } from "@/config/programs";
import { locations } from "@/config/locations";

const STATIC_LAST_UPDATED = new Date("2026-12-10T00:00:00Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = siteConfig.url;

  const [posts, categories] = await Promise.all([
    getAllPosts(),
    getCategoryList(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: programs.onlineCourse.path, priority: 0.9, changeFrequency: "weekly" as const },
    { path: programs.onlineMentoring.path, priority: 0.9, changeFrequency: "weekly" as const },
    { path: programs.offlineMentoring.path, priority: 0.9, changeFrequency: "weekly" as const },
    { path: websiteSeoService.path, priority: 0.9, changeFrequency: "weekly" as const },
    { path: customAppService.path, priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.8, changeFrequency: "daily" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
  ].map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: STATIC_LAST_UPDATED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const locationRoutes: MetadataRoute.Sitemap = locations.map((loc) => ({
    url: `${siteUrl}/lokasi/${loc.slug}`,
    lastModified: STATIC_LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${siteUrl}/blog/category/${cat.slug}`,
    lastModified: STATIC_LAST_UPDATED,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...locationRoutes, ...categoryRoutes, ...postRoutes];
}
