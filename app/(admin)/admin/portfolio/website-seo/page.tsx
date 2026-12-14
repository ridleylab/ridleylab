import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { getAllAdminPortfolios } from "@/lib/portfolio";
import { siteConfig } from "@/config/site";
import PortfolioManager from "@/components/admin/portfolio-manager";

export const metadata = {
  title: `Portofolio Website SEO, GEO & AI-CMS - ${siteConfig.name} Admin`,
};

export default async function AdminPortfolioWebsitePage() {
  const [allItems, media] = await Promise.all([
    getAllAdminPortfolios(),
    prisma.media
      .findMany({
        orderBy: { createdAt: "desc" },
        select: { id: true, filename: true, url: true, folder: true },
      })
      .catch(() => []),
  ]);

  const items = allItems.filter((item) => item.type === "website");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Portofolio Website SEO, GEO &amp; AI-CMS
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            Kelola daftar portofolio website klien yang sudah live dengan
            fondasi SEO, GEO &amp; AI-CMS.
          </p>
        </div>

        <Link
          href="/portfolio?tab=website-seo"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors w-full sm:w-auto"
        >
          <span>Lihat Tab Website SEO</span>
          <ExternalLink size={14} />
        </Link>
      </div>

      <PortfolioManager
        mode="website"
        initialItems={items}
        initialMedia={media}
      />
    </div>
  );
}
