import { siteConfig } from "@/config/site";
import { TOTAL_TOPIC_IDEAS, topicCategories } from "@/config/admin-topics";
import TopicsExplorer from "@/components/admin/topics-explorer";

export const metadata = {
  title: `List Topik Artikel - ${siteConfig.name} Admin`,
};

export default function TopikPage() {
  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          List Topik Artikel ({TOTAL_TOPIC_IDEAS} Ide)
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
          Pilih salah satu dari {TOTAL_TOPIC_IDEAS} ide konten di{" "}
          {topicCategories.length} kategori utama {siteConfig.name} lalu klik{" "}
          <strong>Tulis Artikel</strong> untuk langsung membuka AI Brief Modal.
        </p>
      </div>

      <TopicsExplorer categories={topicCategories} />
    </div>
  );
}
