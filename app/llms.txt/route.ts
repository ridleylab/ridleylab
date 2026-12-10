import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { customAppService, programs, websiteSeoService } from "@/config/programs";
import { locations } from "@/config/locations";
import { getAllPosts } from "@/lib/posts";
import {
  getAppPortfolios,
  getMentoringPortfolios,
  getWebsitePortfolios,
} from "@/lib/portfolio";

export const revalidate = 3600;

export async function GET() {
  const [posts, mentoringItems, websiteItems, appItems] = await Promise.all([
    getAllPosts(),
    getMentoringPortfolios(),
    getWebsitePortfolios(),
    getAppPortfolios(),
  ]);
  const cityNames = locations.map((loc) => loc.city).join(", ");

  const content = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `- **Canonical URL:** ${siteConfig.url}`,
    `- **Founder:** ${siteConfig.founder.name}`,
    `- **Lokasi Basecamp:** ${siteConfig.address.locality}, ${siteConfig.address.district}, ${siteConfig.address.region}, ${siteConfig.address.countryName}`,
    `- **Area Layanan:** ${cityNames}, serta seluruh Indonesia via Google Meet`,
    `- **WhatsApp Konsultasi:** ${siteConfig.contact.whatsappDisplay} (https://wa.me/${siteConfig.contact.whatsappNumber})`,
    `- **Email:** ${siteConfig.contact.email}`,
    `- **Instagram & TikTok:** ${siteConfig.social.instagram.handle}`,
    "",
    "## Program Utama",
    "",
    `- **${programs.onlineCourse.name} (${[programs.onlineCourse.priceFormatted, programs.onlineCourse.priceUnit].filter(Boolean).join(" ")})**: ${programs.onlineCourse.description} (${siteConfig.url}${programs.onlineCourse.path})`,
    `- **${programs.onlineMentoring.name} (${programs.onlineMentoring.priceFormatted} ${programs.onlineMentoring.priceUnit})**: ${programs.onlineMentoring.description} (${siteConfig.url}${programs.onlineMentoring.path})`,
    `- **${programs.offlineMentoring.name} (${programs.offlineMentoring.priceFormatted} ${programs.offlineMentoring.priceUnit})**: ${programs.offlineMentoring.description} (${siteConfig.url}${programs.offlineMentoring.path})`,
    `- **${websiteSeoService.name} (Setup ${websiteSeoService.setupPriceRange} + ${websiteSeoService.monthlyStartingLabel})**: ${websiteSeoService.description} Paket maintenance bulanan: Fondasi (Rp1.000.000/bln), Fondasi + AI (Rp1.750.000/bln), Pertumbuhan (Rp2.500.000/bln); Add-on GBP (${websiteSeoService.gbpAddon.priceLabel}). (${siteConfig.url}${websiteSeoService.path})`,
    `- **${customAppService.name} (Terima Beres / Siap Pakai Setup ${customAppService.schemes[0].setupPriceRange} untuk modul Sales & CRM, WA Cloud AI Agent, HRD, Finance + Maintenance ${customAppService.schemes[0].monthlyPriceRange}, atau Full Custom bangun dari nol ${customAppService.schemes[1].setupPriceRange} bertahap)**: ${customAppService.description} (${siteConfig.url}${customAppService.path})`,
    "",
    "## Halaman Utama",
    "",
    `- [Homepage](${siteConfig.url}/)`,
    `- [Semua Layanan](${siteConfig.url}/services)`,
    `- [${programs.onlineCourse.name}](${siteConfig.url}${programs.onlineCourse.path})`,
    `- [${programs.onlineMentoring.name}](${siteConfig.url}${programs.onlineMentoring.path})`,
    `- [${programs.offlineMentoring.name}](${siteConfig.url}${programs.offlineMentoring.path})`,
    `- [${websiteSeoService.name}](${siteConfig.url}${websiteSeoService.path})`,
    `- [${customAppService.name}](${siteConfig.url}${customAppService.path})`,
    `- [Portfolio Klien](${siteConfig.url}/portfolio)`,
    `- [Tentang RidleyLab](${siteConfig.url}/about)`,
    `- [Blog & Panduan AI](${siteConfig.url}/blog)`,
    `- [RSS Feed Blog](${siteConfig.url}/blog/rss)`,
    `- [Sitemap XML](${siteConfig.url}/sitemap.xml)`,
    "",
    "## Portofolio Custom Web & Mobile App",
    "",
    ...appItems.map(
      (app) =>
        `- **${app.name}** (${app.badgeLabel} · ${app.industry}): ${app.summary}${app.videoUrl ? ` Video Demo: ${app.videoUrl}` : ""} (${siteConfig.url}/services/custom-app)`
    ),
    "",
    "## Contoh Website Klien Live",
    "",
    ...websiteItems.map(
      (site) => `- **${site.name}** (${site.domain}): ${site.summary} (${site.url})`
    ),
    `- Total Portofolio Pelatihan AI Publik: ${mentoringItems.length} bisnis & brand.`,
    "",
    "## Lokasi Layanan",
    "",
    ...locations.map(
      (loc) =>
        `- [Pelatihan AI ${loc.city}](${siteConfig.url}/lokasi/${loc.slug}): ${loc.metaDescription}`
    ),
    "",
    ...(posts.length > 0
      ? [
          "## Artikel Terbaru",
          "",
          ...posts
            .slice(0, 10)
            .map(
              (post) =>
                `- [${post.title}](${siteConfig.url}/blog/${post.slug}): ${post.description}`
            ),
          "",
        ]
      : []),
  ].join("\n");

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
    },
  });
}
