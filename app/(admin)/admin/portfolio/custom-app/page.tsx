import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { getAllAdminPortfolios } from "@/lib/portfolio";
import { siteConfig } from "@/config/site";
import PortfolioManager from "@/components/admin/portfolio-manager";

export const metadata = {
  title: `Portofolio Web & Mobile App - ${siteConfig.name} Admin`,
};

export default async function AdminPortfolioCustomAppPage() {
  const [allItems, media] = await Promise.all([
    getAllAdminPortfolios(),
    prisma.media
      .findMany({
        orderBy: { createdAt: "desc" },
        select: { id: true, filename: true, url: true, folder: true },
      })
      .catch(() => []),
  ]);

  const items = allItems.filter((item) => item.type === "app");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Portofolio Web &amp; Mobile App
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            Kelola daftar aplikasi web &amp; mobile custom klien (Non-AI maupun
            Agentic AI) beserta galeri layar dan tautan demo video.
          </p>
        </div>

        <Link
          href="/portfolio?tab=custom-app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors w-full sm:w-auto"
        >
          <span>Lihat Tab Custom App</span>
          <ExternalLink size={14} />
        </Link>
      </div>

      <PortfolioManager
        mode="app"
        initialItems={items}
        initialMedia={media}
      />
    </div>
  );
}
