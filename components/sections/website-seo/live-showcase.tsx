"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, ExternalLink, Globe, Lock, Search } from "lucide-react";
import { websiteSeoService } from "@/config/programs";
import {
  websitePortfolioItems,
  type WebsitePortfolioItem,
} from "@/config/portfolio";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { VideoDemoButton } from "@/components/ui/video-demo-modal";
import { cn } from "@/lib/utils";

interface WebsiteSeoLiveShowcaseProps {
  items?: WebsitePortfolioItem[];
  variant?: "default" | "subtle";
  borderTop?: boolean;
  title?: string;
  subtitle?: string;
  showRidleyLabNote?: boolean;
  id?: string;
  enableLoadMore?: boolean;
  initialCount?: number;
  showPortfolioLink?: boolean;
  showVideoDemo?: boolean;
  embedded?: boolean;
  enableSearchAndFilter?: boolean;
}

export default function WebsiteSeoLiveShowcase({
  items = websitePortfolioItems,
  variant = "subtle",
  borderTop = true,
  title = "Website Klien yang Sudah Live & Siap SEO + GEO",
  subtitle = "Contoh implementasi website bisnis & brand dengan struktur SEO & GEO yang rapi, cepat diakses, dan siap menangkap leads bisnis secara langsung.",
  showRidleyLabNote = true,
  id = "showcase",
  enableLoadMore = false,
  initialCount = 6,
  showPortfolioLink = false,
  showVideoDemo = true,
  embedded = false,
  enableSearchAndFilter = false,
}: WebsiteSeoLiveShowcaseProps) {
  const [query, setQuery] = useState("");
  const [activeIndustry, setActiveIndustry] = useState("Semua");
  const [visibleCount, setVisibleCount] = useState(initialCount);

  const industries = useMemo(
    () => Array.from(new Set(items.map((item) => item.industry))),
    [items]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchIndustry =
        activeIndustry === "Semua" || item.industry === activeIndustry;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchIndustry && matchQuery;
    });
  }, [items, query, activeIndustry]);

  const displayedItems = filteredItems.slice(0, visibleCount);
  const remainingCount = filteredItems.length - displayedItems.length;
  const hasVideoButton = Boolean(showVideoDemo && websiteSeoService.youtubeDemoUrl);

  const content = (
    <>
      {hasVideoButton ? (
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 leading-tight">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
              {subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <VideoDemoButton
              youtubeUrl={websiteSeoService.youtubeDemoUrl}
              buttonLabel="Tonton Video Demo AI-CMS"
              modalTitle="Video Demo AI-CMS RidleyLab"
              modalDescription="Tur langsung alur AI Article Brief, editor HTML SEO, Live Google SERP Preview, SEO Health Checklist, hingga manajemen media."
              variant="primary"
              size="md"
            />
          </div>
        </div>
      ) : (
        <div className="w-full text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 leading-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>
      )}

      {enableSearchAndFilter && (
        <div className="mb-10 flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mr-1">
              Industri:
            </span>
            {["Semua", ...industries].map((ind) => {
              const active = activeIndustry === ind;
              return (
                <button
                  key={ind}
                  type="button"
                  onClick={() => {
                    setActiveIndustry(ind);
                    setVisibleCount(initialCount);
                  }}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer",
                    active
                      ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  )}
                >
                  {ind}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-400">
              <Search size={17} />
            </div>
            <input
              type="text"
              placeholder="Cari klien, domain, industri, atau kota..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(initialCount);
              }}
              className="w-full pl-11 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:border-zinc-950 dark:focus:border-zinc-400 focus:bg-white dark:focus:bg-zinc-950 text-zinc-950 dark:text-zinc-50 placeholder-zinc-400 rounded-xl outline-none transition-colors text-sm"
            />
          </div>
        </div>
      )}

      {displayedItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {displayedItems.map((item) => (
            <article
              key={item.id}
              className="min-w-0 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden flex flex-col transition-all duration-200 hover:border-zinc-400 dark:hover:border-zinc-600 hover:shadow-lg"
            >
              {/* Monochrome Browser Preview Frame */}
              <div className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
                <div className="px-4 py-2.5 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center gap-3">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  </div>
                  <div className="flex-1 min-w-0 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1 flex items-center gap-1.5 text-[11px] font-mono text-zinc-600 dark:text-zinc-400">
                    <Lock size={10} className="shrink-0 text-zinc-400" />
                    <span className="truncate">https://{item.domain}</span>
                  </div>
                </div>

                {item.screenshot ? (
                  <div className="relative w-full aspect-[16/10] bg-zinc-100 dark:bg-zinc-900">
                    <Image
                      src={item.screenshot}
                      alt={`Tampilan website ${item.name} (${item.domain})`}
                      fill
                      unoptimized={item.screenshot.startsWith("http")}
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                  </div>
                ) : (
                  <div className="p-5 aspect-[16/10] flex flex-col justify-between bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-950">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 truncate">
                        {item.domain}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Live &amp; Indexed
                      </span>
                    </div>

                    <div className="my-auto space-y-2 py-2">
                      <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-snug line-clamp-1">
                        {item.name}
                      </div>
                      <div className="h-2 w-4/5 rounded-full bg-zinc-200/80 dark:bg-zinc-800" />
                      <div className="h-2 w-3/5 rounded-full bg-zinc-200/60 dark:bg-zinc-800/70" />
                    </div>

                    <div className="flex flex-wrap gap-1.5 text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">
                      <span className="px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                        SEO &amp; GEO Ready
                      </span>
                      <span className="px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                        Fast Load
                      </span>
                      <span className="px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                        WA Funnel
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400 truncate">
                    {item.industry}
                  </span>
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-500 shrink-0">
                    {item.location}
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-2">
                  {item.name}
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                  {item.summary}
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mb-6 flex-1">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <Check
                        size={15}
                        className="shrink-0 mt-0.5 text-zinc-900 dark:text-zinc-100"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <span>Kunjungi Website</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
          <p className="text-zinc-500 dark:text-zinc-400 text-base font-medium">
            Tidak ada portofolio website yang cocok dengan pencarian Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndustry("Semua");
              setVisibleCount(initialCount);
            }}
            className="inline-block mt-3 text-sm font-semibold text-zinc-950 dark:text-zinc-100 underline underline-offset-4 cursor-pointer"
          >
            Reset Pencarian &amp; Filter
          </button>
        </div>
      )}

      {enableLoadMore && remainingCount > 0 && (
        <div className="mt-10 text-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => setVisibleCount((prev) => prev + 6)}
          >
            Tampilkan Lebih Banyak (+{remainingCount} lagi)
          </Button>
        </div>
      )}

      {!enableLoadMore && showPortfolioLink && (
        <div className="mt-8 text-center">
          <Link
            href="/portfolio?tab=website-seo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-100 hover:underline underline-offset-4"
          >
            <span>Lihat Semua Portofolio Website</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      )}

      {showRidleyLabNote && (
        <div className="mt-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-5 py-4 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          <Globe
            size={18}
            className="shrink-0 mt-0.5 sm:mt-0 text-zinc-900 dark:text-zinc-100"
          />
          <span>
            <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
              Referensi standar arsitektur langsung:
            </strong>{" "}
            Website{" "}
            <Link
              href="/"
              className="font-medium underline underline-offset-2 text-zinc-950 dark:text-zinc-100"
            >
              ridleylab.com
            </Link>{" "}
            ini sendiri dibangun dengan standar kecepatan, Schema.org{" "}
            <code className="text-[11px]">@graph</code>,{" "}
            <code className="text-[11px]">/llms.txt</code>, dan alur
            AI-CMS yang sama.
          </span>
        </div>
      )}
    </>
  );

  if (embedded) {
    return <div id={id}>{content}</div>;
  }

  return (
    <Section id={id} variant={variant} borderTop={borderTop}>
      <Container size="xl">{content}</Container>
    </Section>
  );
}
