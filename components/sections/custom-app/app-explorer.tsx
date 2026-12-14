"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Play,
} from "lucide-react";
import type {
  AppPortfolioGalleryItem,
  AppPortfolioItem,
} from "@/config/portfolio";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Modal } from "@/components/ui/modal";
import { Section } from "@/components/ui/section";
import {
  extractYouTubeId,
  YouTubeVideoModal,
} from "@/components/ui/video-demo-modal";
import { cn } from "@/lib/utils";

interface AppExplorerProps {
  app: AppPortfolioItem;
  apps?: AppPortfolioItem[];
  id?: string;
  variant?: "default" | "subtle";
  borderTop?: boolean;
  heading?: string;
  subtitle?: string;
  embedded?: boolean;
}

const ALL_MODULE = "Semua";

export default function AppExplorer({
  app,
  apps,
  id,
  variant = "default",
  borderTop = true,
  heading,
  subtitle,
  embedded = false,
}: AppExplorerProps) {
  const resolvedApps = useMemo(() => {
    if (apps && apps.length > 0) return apps;
    return [app];
  }, [apps, app]);

  const [activeAppIndex, setActiveAppIndex] = useState<number>(0);
  const safeAppIndex = Math.min(
    activeAppIndex,
    Math.max(0, resolvedApps.length - 1)
  );
  const activeApp = resolvedApps[safeAppIndex] || app;
  const resolvedHeading =
    resolvedApps.length > 1 || !heading
      ? `Portofolio Aplikasi: ${activeApp.name}`
      : heading;
  const resolvedSubtitle =
    resolvedApps.length > 1 || !subtitle ? activeApp.summary : subtitle;

  const galleryItems: AppPortfolioGalleryItem[] = useMemo(() => {
    if (activeApp.gallery && activeApp.gallery.length > 0) {
      return activeApp.gallery;
    }
    return [
      {
        src: activeApp.image,
        title: activeApp.name,
        caption: activeApp.summary,
        module: "Workspace",
      },
    ];
  }, [activeApp]);

  const moduleTabs = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of galleryItems) {
      const mod = item.module?.trim();
      if (mod) {
        counts.set(mod, (counts.get(mod) || 0) + 1);
      }
    }
    const tabs = [{ name: ALL_MODULE, count: galleryItems.length }];
    for (const [name, count] of counts.entries()) {
      tabs.push({ name, count });
    }
    return tabs;
  }, [galleryItems]);

  const [selectedModule, setSelectedModule] = useState<string>(ALL_MODULE);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);

  const filmstripRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartX = useRef<number | null>(null);

  const visibleItems = useMemo(() => {
    if (selectedModule === ALL_MODULE) return galleryItems;
    const filtered = galleryItems.filter(
      (item) => (item.module || "").trim() === selectedModule
    );
    return filtered.length > 0 ? filtered : galleryItems;
  }, [galleryItems, selectedModule]);

  const safeIndex = Math.min(activeIndex, Math.max(0, visibleItems.length - 1));
  const currentItem = visibleItems[safeIndex] || visibleItems[0];
  const youtubeId = extractYouTubeId(activeApp.videoUrl);

  const handleSelectApp = (idx: number) => {
    setActiveAppIndex(idx);
    setSelectedModule(ALL_MODULE);
    setActiveIndex(0);
  };

  const handleSelectModule = (modName: string) => {
    setSelectedModule(modName);
    setActiveIndex(0);
  };

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev <= 0 ? visibleItems.length - 1 : prev - 1
    );
  }, [visibleItems.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev >= visibleItems.length - 1 ? 0 : prev + 1
    );
  }, [visibleItems.length]);

  // Keep active thumbnail smoothly centered inside the horizontal filmstrip
  useEffect(() => {
    const strip = filmstripRef.current;
    const activeBtn = thumbRefs.current[safeIndex];
    if (!strip || !activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.clientWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [safeIndex, selectedModule]);

  // Arrow-key navigation inside Lightbox modal
  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLightboxOpen, goPrev, goNext]);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta > 40) {
      goPrev();
    } else if (delta < -40) {
      goNext();
    }
  };

  const formatCounter = (idx: number, total: number) =>
    `${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  const progressPercent =
    visibleItems.length > 0 ? ((safeIndex + 1) / visibleItems.length) * 100 : 100;

  const inner = (
    <>
      {/* Multi-App Switcher (auto-renders when > 1 custom app exists) */}
        {resolvedApps.length > 1 && (
          <div
            role="tablist"
            aria-label="Pilih portofolio Custom Web & Mobile App"
            className="flex flex-wrap items-center gap-2 mb-6"
          >
            {resolvedApps.map((item, idx) => {
              const selected = idx === safeAppIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectApp(idx)}
                  className={cn(
                    "cursor-pointer rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors",
                    selected
                      ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                      : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-100"
                  )}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Header & Video Action */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2">
              {activeApp.badgeLabel} · {activeApp.industry} · {activeApp.location}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 leading-tight">
              {resolvedHeading}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {resolvedSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {youtubeId && (
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => setIsVideoOpen(true)}
              >
                <Play size={15} />
                <span>Tonton Video Demo</span>
              </Button>
            )}
            {activeApp.websiteUrl && (
              <a
                href={activeApp.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <span>Kunjungi Website</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Explorer Frame */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm overflow-hidden">
          {/* Module Filter Bar */}
          {moduleTabs.length > 2 && (
            <div className="flex items-center gap-2 overflow-x-auto px-4 sm:px-6 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60">
              {moduleTabs.map((tab) => {
                const isActive = selectedModule === tab.name;
                return (
                  <button
                    key={tab.name}
                    type="button"
                    onClick={() => handleSelectModule(tab.name)}
                    className={cn(
                      "shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      isActive
                        ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                        : "bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-100"
                    )}
                  >
                    {tab.name} ({tab.count})
                  </button>
                );
              })}
            </div>
          )}

          {/* Browser Chrome Header + Counter */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-zinc-950 dark:text-zinc-100 truncate">
                  {currentItem.module ? `${currentItem.module} · ` : ""}
                  {currentItem.title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                {formatCounter(safeIndex, visibleItems.length)}
              </span>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label="Perbesar tampilan layar"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <Maximize2 size={13} />
                <span className="hidden sm:inline">Perbesar</span>
              </button>
            </div>
          </div>

          {/* Main Interactive Stage */}
          <div
            className="relative bg-zinc-100 dark:bg-zinc-900/90 select-none"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="relative aspect-[16/9] w-full max-h-[540px] mx-auto overflow-hidden">
              <Image
                key={currentItem.src}
                src={currentItem.src}
                alt={`${activeApp.name} - ${currentItem.title}`}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-contain"
              />
            </div>

            {visibleItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Layar sebelumnya"
                  className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-11 sm:w-11 rounded-full border border-zinc-300/80 dark:border-zinc-700/80 bg-white/90 dark:bg-zinc-950/90 text-zinc-950 dark:text-zinc-50 shadow-md flex items-center justify-center hover:bg-zinc-950 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-950 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Layar berikutnya"
                  className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-11 sm:w-11 rounded-full border border-zinc-300/80 dark:border-zinc-700/80 bg-white/90 dark:bg-zinc-950/90 text-zinc-950 dark:text-zinc-50 shadow-md flex items-center justify-center hover:bg-zinc-950 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-950 transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thin Slide Progress Bar */}
          <div className="h-1 w-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full bg-zinc-950 dark:bg-zinc-100 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Active Screen Caption + Swipe Hint (Mobile) */}
          <div className="px-4 sm:px-6 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              {currentItem.caption || activeApp.summary}
            </p>
            {visibleItems.length > 1 && (
              <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 shrink-0 sm:hidden">
                Geser gambar ke kiri / kanan
              </span>
            )}
          </div>

          {/* Scrollable Thumbnail Filmstrip */}
          {visibleItems.length > 1 && (
            <div
              ref={filmstripRef}
              className="flex items-stretch gap-3 overflow-x-auto px-4 sm:px-6 py-4 bg-zinc-50/70 dark:bg-zinc-900/40"
            >
              {visibleItems.map((item, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={item.src}
                    ref={(el) => {
                      thumbRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "shrink-0 w-40 sm:w-44 rounded-xl border text-left overflow-hidden transition-all cursor-pointer",
                      isActive
                        ? "border-zinc-950 dark:border-zinc-100 ring-1 ring-zinc-950 dark:ring-zinc-100 bg-white dark:bg-zinc-950"
                        : "border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/60 opacity-75 hover:opacity-100"
                    )}
                  >
                    <div className="relative aspect-[16/9] w-full bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                      <Image
                        src={item.src}
                        alt={item.title}
                        fill
                        sizes="176px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                        {String(idx + 1).padStart(2, "0")}
                        {item.module ? ` · ${item.module}` : ""}
                      </p>
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate mt-0.5">
                        {item.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Highlights Summary */}
        {activeApp.highlights.length > 0 && (
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {activeApp.highlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
              >
                <CheckCircle2
                  size={16}
                  className="shrink-0 mt-0.5 text-zinc-900 dark:text-zinc-100"
                />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        )}

      {/* Lightbox Fullscreen Modal */}
      <Modal
        open={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        title={`${currentItem.module ? `${currentItem.module} · ` : ""}${currentItem.title}`}
        description={currentItem.caption}
        size="lg"
        className="max-w-5xl"
        footer={
          <div className="w-full flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              {formatCounter(safeIndex, visibleItems.length)}
            </span>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={goPrev}
                disabled={visibleItems.length <= 1}
              >
                <ChevronLeft size={15} />
                <span>Sebelumnya</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={goNext}
                disabled={visibleItems.length <= 1}
              >
                <span>Berikutnya</span>
                <ChevronRight size={15} />
              </Button>
            </div>
          </div>
        }
      >
        <div
          className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <Image
            src={currentItem.src}
            alt={`${activeApp.name} - ${currentItem.title}`}
            fill
            sizes="95vw"
            className="object-contain"
          />
        </div>
      </Modal>

      {/* Click-to-Play YouTube Demo Modal */}
      {activeApp.videoUrl && youtubeId && (
        <YouTubeVideoModal
          open={isVideoOpen}
          onClose={() => setIsVideoOpen(false)}
          youtubeUrl={activeApp.videoUrl}
          title={`Video Demo Aplikasi: ${activeApp.name}`}
          description={activeApp.summary}
        />
      )}
    </>
  );

  if (embedded) {
    return <div id={id}>{inner}</div>;
  }

  return (
    <Section id={id} variant={variant} borderTop={borderTop}>
      <Container size="xl">{inner}</Container>
    </Section>
  );
}
