"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import type {
  AppPortfolioItem,
  PortfolioItem,
  WebsitePortfolioItem,
} from "@/config/portfolio";
import { programs } from "@/config/programs";
import PortfolioContent from "@/components/portfolio/portfolio-content";
import AppExplorer from "@/components/sections/custom-app/app-explorer";
import WebsiteSeoLiveShowcase from "@/components/sections/website-seo/live-showcase";
import { ButtonLink } from "@/components/ui/button";
import { VideoDemoButton } from "@/components/ui/video-demo-modal";
import { cn } from "@/lib/utils";

export type PortfolioTabId =
  | "offline-mentoring"
  | "online-mentoring"
  | "website-seo"
  | "custom-app";

interface PortfolioTabsHubProps {
  offlineItems: PortfolioItem[];
  onlineItems: PortfolioItem[];
  websiteItems: WebsitePortfolioItem[];
  appItems: AppPortfolioItem[];
}

const VALID_TABS = new Set<PortfolioTabId>([
  "offline-mentoring",
  "online-mentoring",
  "website-seo",
  "custom-app",
]);

function parseTabId(value: string | null | undefined): PortfolioTabId | null {
  if (!value) return null;
  return VALID_TABS.has(value as PortfolioTabId)
    ? (value as PortfolioTabId)
    : null;
}

export default function PortfolioTabsHub({
  offlineItems,
  onlineItems,
  websiteItems,
  appItems,
}: PortfolioTabsHubProps) {
  const searchParams = useSearchParams();
  const rawTabParam = searchParams.get("tab");
  const paramTab = parseTabId(rawTabParam);

  const [tabOverride, setTabOverride] = useState<{
    tab: PortfolioTabId;
    forParam: string | null;
  } | null>(null);
  const [hashTab, setHashTab] = useState<PortfolioTabId | null>(null);

  const [appQuery, setAppQuery] = useState("");
  const [appCategory, setAppCategory] = useState("Semua");

  const effectiveOverride =
    tabOverride && tabOverride.forParam === rawTabParam
      ? tabOverride.tab
      : null;
  const activeTab: PortfolioTabId =
    effectiveOverride ?? paramTab ?? hashTab ?? "offline-mentoring";

  useEffect(() => {
    const syncFromHash = () => {
      const rawHash = window.location.hash.replace(/^#/, "").trim();
      if (!rawHash) return;

      const direct = parseTabId(rawHash);
      if (direct) {
        setHashTab(direct);
        return;
      }

      if (onlineItems.some((item) => item.slug === rawHash)) {
        setHashTab("online-mentoring");
        return;
      }
      if (offlineItems.some((item) => item.slug === rawHash)) {
        setHashTab("offline-mentoring");
        return;
      }
      if (websiteItems.some((item) => item.slug === rawHash)) {
        setHashTab("website-seo");
        return;
      }
      if (appItems.some((item) => item.slug === rawHash)) {
        setHashTab("custom-app");
      }
    };

    const raf = requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [offlineItems, onlineItems, websiteItems, appItems]);

  const handleSelectTab = (tabId: PortfolioTabId) => {
    setTabOverride({ tab: tabId, forParam: rawTabParam });
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `/portfolio?tab=${tabId}`);
    }
  };

  const tabs: Array<{
    id: PortfolioTabId;
    label: string;
    count: number;
  }> = [
    {
      id: "offline-mentoring",
      label: "Offline Mentoring",
      count: offlineItems.length,
    },
    {
      id: "online-mentoring",
      label: "Online Mentoring",
      count: onlineItems.length,
    },
    {
      id: "website-seo",
      label: "Website SEO, GEO & AI-CMS",
      count: websiteItems.length,
    },
    {
      id: "custom-app",
      label: "Custom Web & Mobile App",
      count: appItems.length,
    },
  ];

  const appCategories = useMemo(() => {
    const set = new Set<string>();
    for (const item of appItems) {
      const cat = (item.badgeLabel || item.industry || "").trim();
      if (cat) set.add(cat);
    }
    return Array.from(set);
  }, [appItems]);

  const filteredApps = useMemo(() => {
    const q = appQuery.trim().toLowerCase();
    return appItems.filter((item) => {
      const badgeOrIndustry = (item.badgeLabel || item.industry || "").trim();
      const matchCat =
        appCategory === "Semua" || badgeOrIndustry === appCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.badgeLabel.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.gallery.some(
          (g) =>
            g.title.toLowerCase().includes(q) ||
            (g.module || "").toLowerCase().includes(q)
        );
      return matchCat && matchQuery;
    });
  }, [appItems, appQuery, appCategory]);

  return (
    <div>
      {/* 4 Service Category Tabs */}
      <div
        role="tablist"
        aria-label="Pilih layanan portofolio RidleyLab"
        className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-1.5 mb-10"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectTab(tab.id)}
              className={cn(
                "cursor-pointer flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-all",
                isActive
                  ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-white/60 dark:hover:bg-zinc-950/50"
              )}
            >
              <span className="truncate">{tab.label}</span>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-mono",
                  isActive
                    ? "bg-white/15 text-white dark:bg-zinc-950/15 dark:text-zinc-950"
                    : "bg-zinc-200/80 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                )}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel 1: Offline Mentoring */}
      {activeTab === "offline-mentoring" && (
        <div role="tabpanel" aria-label="Offline Mentoring" id="offline-mentoring">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 leading-tight">
                Portofolio Offline Mentoring
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Dokumentasi pendampingan tatap muka dan penerapan workflow AI
                Social Media Marketing (Instagram &amp; TikTok) bersama tim
                internal bisnis klien.
              </p>
            </div>
            {programs.offlineMentoring.youtubeDemoUrl && (
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <VideoDemoButton
                  variant="primary"
                  size="md"
                  buttonLabel="Tonton Cuplikan Offline Mentoring"
                  modalTitle="Lihat Suasana Workshop Offline Mentoring RidleyLab"
                  modalDescription="Dokumentasi pendampingan tatap muka langsung di lokasi bisnis klien bersama tim konten internal."
                  youtubeUrl={programs.offlineMentoring.youtubeDemoUrl}
                />
              </div>
            )}
          </div>

          <PortfolioContent items={offlineItems} />
        </div>
      )}

      {/* Tab Panel 2: Online Mentoring */}
      {activeTab === "online-mentoring" && (
        <div role="tabpanel" aria-label="Online Mentoring" id="online-mentoring">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 leading-tight">
                Portofolio Online Mentoring
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Dokumentasi pendampingan intensif 8x sesi live via Google Meet
                untuk menyusun sistem riset, skrip hook AI, dan funnel
                WhatsApp tim konten bisnis.
              </p>
            </div>
            {programs.onlineMentoring.youtubeDemoUrl && (
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <VideoDemoButton
                  variant="primary"
                  size="md"
                  buttonLabel="Tonton Cuplikan Online Mentoring"
                  modalTitle="Cuplikan Sesi Online Mentoring RidleyLab"
                  modalDescription="Suasana live share screen prompt AI & bedah funnel tim via Google Meet."
                  youtubeUrl={programs.onlineMentoring.youtubeDemoUrl}
                />
              </div>
            )}
          </div>

          {onlineItems.length > 0 ? (
            <PortfolioContent items={onlineItems} />
          ) : (
            <div className="rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-8 sm:p-12 text-center">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3">
                Dokumentasi Studi Kasus Online Mentoring Sedang Disiapkan
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-6 leading-relaxed">
                Kurikulum Online Mentoring menerapkan SOP dan workflow AI yang
                sama dengan program Offline Mentoring kami. Anda dapat melihat
                cuplikan sesi live Google Meet atau membaca rincian kurikulumnya
                terlebih dahulu.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {programs.onlineMentoring.youtubeDemoUrl && (
                  <VideoDemoButton
                    variant="primary"
                    size="md"
                    buttonLabel="Tonton Cuplikan Google Meet"
                    modalTitle="Cuplikan Sesi Online Mentoring RidleyLab"
                    modalDescription="Suasana live share screen prompt AI & bedah funnel tim via Google Meet."
                    youtubeUrl={programs.onlineMentoring.youtubeDemoUrl}
                  />
                )}
                <ButtonLink
                  href="/services/online-mentoring"
                  variant="outline"
                  size="md"
                >
                  <span>Pelajari Online Mentoring</span>
                  <ArrowRight size={15} />
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab Panel 3: Website SEO, GEO & AI-CMS */}
      {activeTab === "website-seo" && (
        <div role="tabpanel" aria-label="Website SEO, GEO & AI-CMS">
          <WebsiteSeoLiveShowcase
            id="website-seo"
            embedded
            enableSearchAndFilter
            enableLoadMore
            initialCount={6}
            showVideoDemo
            items={websiteItems}
            title="Portofolio Website SEO, GEO & AI-CMS"
            subtitle="Website klien bisnis & brand (jasa, manufaktur, hingga B2B) yang sudah live, terindeks organik di Google Search, dan siap dikutip AI Search (GEO)."
          />
        </div>
      )}

      {/* Tab Panel 4: Custom Web & Mobile App */}
      {activeTab === "custom-app" && (
        <div role="tabpanel" aria-label="Custom Web & Mobile App" id="custom-app">
          {appItems.length > 0 && (
            <div className="mb-8 flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mr-1">
                  Kategori:
                </span>
                {["Semua", ...appCategories].map((cat) => {
                  const active = appCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setAppCategory(cat)}
                      className={cn(
                        "px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer",
                        active
                          ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                          : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                      )}
                    >
                      {cat}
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
                  placeholder="Cari aplikasi, industri, modul, atau kota..."
                  value={appQuery}
                  onChange={(e) => setAppQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:border-zinc-950 dark:focus:border-zinc-400 focus:bg-white dark:focus:bg-zinc-950 text-zinc-950 dark:text-zinc-50 placeholder-zinc-400 rounded-xl outline-none transition-colors text-sm"
                />
              </div>
            </div>
          )}

          {filteredApps.length > 0 ? (
            <AppExplorer
              key={filteredApps.map((a) => a.id).join(",")}
              embedded
              app={filteredApps[0]}
              apps={filteredApps}
              heading={`Portofolio Custom App: ${filteredApps[0].name}`}
              subtitle={filteredApps[0].summary}
            />
          ) : (
            <div className="text-center py-16 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
              <p className="text-zinc-500 dark:text-zinc-400 text-base font-medium">
                Tidak ada portofolio Custom App yang cocok dengan pencarian
                Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setAppQuery("");
                  setAppCategory("Semua");
                }}
                className="inline-block mt-3 text-sm font-semibold text-zinc-950 dark:text-zinc-100 underline underline-offset-4 cursor-pointer"
              >
                Reset Pencarian &amp; Filter
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
