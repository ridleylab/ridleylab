import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { getAllAdminPortfolios } from "@/lib/portfolio";
import { isOnlineMentoringProgram } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
import PortfolioManager from "@/components/admin/portfolio-manager";

export const metadata = {
  title: `Portofolio Online Mentoring - ${siteConfig.name} Admin`,
};

export default async function AdminPortfolioOnlineMentoringPage() {
  const [allItems, media] = await Promise.all([
    getAllAdminPortfolios(),
    prisma.media
      .findMany({
        orderBy: { createdAt: "desc" },
        select: { id: true, filename: true, url: true, folder: true },
      })
      .catch(() => []),
  ]);

  const items = allItems.filter(
    (item) =>
      item.type === "mentoring" && isOnlineMentoringProgram(item.program)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Portofolio Online Mentoring
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            Kelola portofolio pendampingan via Google Meet untuk halaman
            /services/online-mentoring dan tab Online Mentoring di /portfolio.
          </p>
        </div>

        <Link
          href="/portfolio?tab=online-mentoring"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors w-full sm:w-auto"
        >
          <span>Lihat Tab Online Mentoring</span>
          <ExternalLink size={14} />
        </Link>
      </div>

      <PortfolioManager
        mode="mentoring"
        mentoringSubtype="online"
        initialItems={items}
        initialMedia={media}
      />
    </div>
  );
}
