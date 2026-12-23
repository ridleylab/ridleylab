"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  deleteTopicIdeaAction,
  generateCategoryTopicsAction,
  resetCategoryTopicsAction,
} from "@/app/(admin)/admin/docs/topik/actions";
import type { TopicCategoryWithStatus } from "@/lib/topics";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export interface TopicCategoryGroup {
  name: string;
  topics: string[];
  defaultCta?: string;
}

interface TopicsExplorerProps {
  initialCategories: TopicCategoryWithStatus[];
}

export default function TopicsExplorer({
  initialCategories,
}: TopicsExplorerProps) {
  const { toast } = useToast();
  const [categories, setCategories] =
    useState<TopicCategoryWithStatus[]>(initialCategories);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [hideUsed, setHideUsed] = useState(false);

  const [busyCategory, setBusyCategory] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<
    "append" | "replace" | "reset" | null
  >(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [replaceTarget, setReplaceTarget] = useState<string | null>(null);

  const totalUsedCount = useMemo(
    () => categories.reduce((sum, c) => sum + c.usedCount, 0),
    [categories]
  );

  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    return categories
      .filter((c) => activeCategory === "Semua" || c.name === activeCategory)
      .map((c) => {
        const topics = c.topics.filter((topic) => {
          if (hideUsed && topic.matchedPost) return false;
          if (q && !topic.title.toLowerCase().includes(q)) return false;
          return true;
        });
        return {
          ...c,
          visibleTopics: topics,
        };
      })
      .filter((c) => c.visibleTopics.length > 0 || (!q && !hideUsed));
  }, [categories, search, activeCategory, hideUsed]);

  const handleGenerate = async (
    category: string,
    mode: "append" | "replace"
  ) => {
    setBusyCategory(category);
    setBusyAction(mode);
    const res = await generateCategoryTopicsAction({
      category,
      mode,
      count: mode === "replace" ? 15 : 10,
    });
    setBusyCategory(null);
    setBusyAction(null);

    if (res.success && res.categories) {
      setCategories(res.categories);
      toast({
        title:
          mode === "replace"
            ? `${res.addedCount ?? 0} topik baru AI menggantikan daftar lama`
            : `${res.addedCount ?? 0} ide topik AI ditambahkan`,
        description: `Kategori: ${category}`,
        variant: "success",
      });
    } else {
      toast({
        title: "Gagal generate ide topik AI",
        description: res.error || "Terjadi kesalahan saat memanggil AI.",
        variant: "error",
      });
    }
  };

  const handleConfirmReplace = async () => {
    if (!replaceTarget) return;
    const target = replaceTarget;
    setReplaceTarget(null);
    await handleGenerate(target, "replace");
  };

  const handleReset = async (category: string) => {
    setBusyCategory(category);
    setBusyAction("reset");
    const res = await resetCategoryTopicsAction(category);
    setBusyCategory(null);
    setBusyAction(null);

    if (res.success && res.categories) {
      setCategories(res.categories);
      toast({
        title: "Daftar topik dikembalikan ke bawaan",
        description: `Kategori: ${category}`,
        variant: "success",
      });
    } else {
      toast({
        title: "Gagal mereset topik",
        description: res.error || "Terjadi kesalahan.",
        variant: "error",
      });
    }
  };

  const handleDelete = async (id: string, title: string) => {
    setDeletingId(id);
    const res = await deleteTopicIdeaAction(id);
    setDeletingId(null);

    if (res.success && res.categories) {
      setCategories(res.categories);
      toast({
        title: "Ide topik dihapus",
        description: title,
        variant: "success",
      });
    } else {
      toast({
        title: "Gagal menghapus topik",
        description: res.error || "Terjadi kesalahan.",
        variant: "error",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Search + Hide Used Toggle + Category Pills (2 clean rows) */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-4 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 sm:max-w-md w-full">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari ide topik artikel..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-sm text-zinc-950 dark:text-zinc-50 placeholder-zinc-400 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
            />
          </div>

          <button
            type="button"
            onClick={() => setHideUsed((prev) => !prev)}
            className={cn(
              "inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer shrink-0",
              hideUsed
                ? "border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600"
            )}
          >
            <CheckCircle2 size={14} />
            <span>
              {hideUsed
                ? "Menampilkan Belum Dipakai"
                : `Sembunyikan Sudah Dipakai (${totalUsedCount})`}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2 pt-0.5">
          {["Semua", ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer",
                activeCategory === cat
                  ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredGroups.map((group) => {
          const isBusy = busyCategory === group.name;
          const canReset =
            group.hasAiTopics || group.topics.length !== group.presetCount;

          return (
            <div
              key={group.name}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 overflow-hidden flex flex-col"
            >
              <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 leading-snug">
                    {group.name}
                  </h2>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {group.usedCount > 0 && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                        {group.usedCount} terpakai
                      </span>
                    )}
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300">
                      {group.visibleTopics.length} Topik
                    </span>
                  </div>
                </div>

                {/* AI Copilot Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleGenerate(group.name, "append")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 text-[11px] font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
                  >
                    {isBusy && busyAction === "append" ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <Sparkles size={12} />
                    )}
                    <span>+10 Ide AI</span>
                  </button>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => setReplaceTarget(group.name)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 text-[11px] font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {isBusy && busyAction === "replace" ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <RefreshCw size={12} />
                    )}
                    <span>Ganti Semua (AI)</span>
                  </button>

                  {canReset && (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleReset(group.name)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      {isBusy && busyAction === "reset" ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <RotateCcw size={12} />
                      )}
                      <span>Reset Bawaan</span>
                    </button>
                  )}
                </div>
              </div>

              <ul className="divide-y divide-zinc-100 dark:divide-zinc-800 max-h-[420px] overflow-y-auto p-2 flex-1">
                {group.visibleTopics.map((topic, idx) => {
                  const isUsed = Boolean(topic.matchedPost);
                  const ctaQuery = group.defaultCta
                    ? `&cta=${encodeURIComponent(group.defaultCta)}`
                    : "";
                  const writeUrl = `/admin/posts/new?topic=${encodeURIComponent(
                    topic.title
                  )}&category=${encodeURIComponent(group.name)}${ctaQuery}`;

                  return (
                    <li
                      key={topic.id}
                      className={cn(
                        "p-3 transition-colors flex items-start justify-between gap-3 rounded-xl",
                        isUsed
                          ? "bg-zinc-50/60 dark:bg-zinc-950/30"
                          : "hover:bg-zinc-50 dark:hover:bg-zinc-950/60"
                      )}
                    >
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <span className="text-zinc-400 font-mono text-xs mt-0.5 shrink-0">
                          {(idx + 1).toString().padStart(2, "0")}.
                        </span>
                        <div className="min-w-0 space-y-1.5">
                          <p
                            className={cn(
                              "text-sm font-medium leading-snug",
                              isUsed
                                ? "text-zinc-500 dark:text-zinc-400"
                                : "text-zinc-800 dark:text-zinc-200"
                            )}
                          >
                            {topic.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {topic.matchedPost && (
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold border",
                                  topic.matchedPost.draft
                                    ? "border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                                    : "border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300"
                                )}
                              >
                                <CheckCircle2 size={10} />
                                {topic.matchedPost.draft
                                  ? "Di Draft"
                                  : "Sudah Terbit"}
                              </span>
                            )}
                            {topic.source === "ai" && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2 py-0.5 text-[10px] font-mono font-semibold text-zinc-600 dark:text-zinc-300">
                                <Sparkles size={9} />
                                AI
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {topic.matchedPost ? (
                          <Link
                            href={`/admin/posts/${topic.matchedPost.slug}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 text-[11px] font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
                          >
                            <span>Edit Artikel</span>
                            <ArrowUpRight size={12} />
                          </Link>
                        ) : (
                          <>
                            <Link
                              href={writeUrl}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 text-[11px] font-semibold hover:opacity-90 transition-opacity shrink-0"
                            >
                              <span>Tulis Artikel</span>
                              <ArrowUpRight size={12} />
                            </Link>
                            <button
                              type="button"
                              aria-label={`Hapus ide ${topic.title}`}
                              disabled={deletingId === topic.id}
                              onClick={() => handleDelete(topic.id, topic.title)}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-40"
                            >
                              {deletingId === topic.id ? (
                                <Loader2 size={13} className="animate-spin" />
                              ) : (
                                <Trash2 size={13} />
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </li>
                  );
                })}

                {group.visibleTopics.length === 0 && (
                  <li className="py-10 px-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
                    Semua ide di kategori ini sudah terpakai atau tidak ada yang
                    cocok. Klik <strong>+10 Ide AI</strong> di atas untuk
                    membuat topik segar baru.
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>

      {filteredGroups.length === 0 && (
        <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Tidak ada ide topik yang sesuai pencarian Anda.
        </div>
      )}

      {/* Confirmation Modal for Ganti Semua (AI) */}
      <Modal
        open={replaceTarget !== null}
        onClose={() => setReplaceTarget(null)}
        title="Ganti Semua Ide dengan AI?"
        description={
          replaceTarget
            ? `AI akan membuat 15 ide topik segar baru untuk menggantikan daftar saat ini pada kategori "${replaceTarget}". Artikel yang sudah terbit maupun draft di blog Anda tetap aman dan otomatis dihindari AI.`
            : undefined
        }
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setReplaceTarget(null)}
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleConfirmReplace}
            >
              <Sparkles size={14} />
              <span>Ya, Ganti Semua</span>
            </Button>
          </div>
        }
      >
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Tenang, Anda tetap bisa menekan <strong>Reset Bawaan</strong> kapan
          saja untuk mengembalikan ide topik standar RidleyLab di kategori ini.
        </p>
      </Modal>
    </div>
  );
}
