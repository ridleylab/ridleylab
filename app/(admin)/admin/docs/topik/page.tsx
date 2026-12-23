import { siteConfig } from "@/config/site";
import { getTopicCategoriesWithStatus } from "@/lib/topics";
import TopicsExplorer from "@/components/admin/topics-explorer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: `List Topik Artikel - ${siteConfig.name} Admin`,
};

export default async function TopikPage() {
  const { categories, totalTopics, usedTopics, availableTopics } =
    await getTopicCategoriesWithStatus();

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            List Topik Artikel ({totalTopics} Ide)
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            Dilengkapi AI Topic Copilot (tersimpan di Neon DB) dan deteksi
            otomatis artikel yang sudah terbit atau ada di draft.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1.5 text-zinc-800 dark:text-zinc-200">
            {availableTopics} Siap Ditulis
          </span>
          <span className="rounded-full border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 text-emerald-700 dark:text-emerald-300">
            {usedTopics} Sudah Dipakai
          </span>
        </div>
      </div>

      <TopicsExplorer initialCategories={categories} />
    </div>
  );
}
