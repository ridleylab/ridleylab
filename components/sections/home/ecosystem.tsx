"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  FileCode2,
  Globe,
  Layers,
  MessageSquare,
  RotateCcw,
  Search,
  Sparkles,
  Workflow,
} from "lucide-react";
import { customAppService, websiteSeoService } from "@/config/programs";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import ThinkingPerson from "@/components/sections/home/thinking-person";
import styles from "./ecosystem.module.css";
import { cn } from "@/lib/utils";

interface GrowthPhase {
  id: string;
  step: string;
  tabTitle: string;
  mobileTitle: string;
  serviceLabel: string;
  kicker: string;
  headline: string;
  problem: string;
  solution: string;
  nextStep: string;
  href: string;
  ctaLabel: string;
  nextLabel: string;
  nextIndex: number;
}

const PHASES: GrowthPhase[] = [
  {
    id: "traffic",
    step: "01",
    tabTitle: "Tarik Traffic",
    mobileTitle: "Traffic",
    serviceLabel: "Pelatihan AI Sosmed",
    kicker: "FASE 01 · PELATIHAN AI SOCIAL MEDIA MARKETING",
    headline: "Konten Rutin Jalan Tanpa Tergantung Owner",
    problem:
      "Tim konten sering buntu ide, produksi video pendek lambat, dan penjualan dari Instagram/TikTok masih bergantung ke owner.",
    solution:
      "Mulai dari Online Course dasar (perorangan) atau In-House Mentoring 8x sesi untuk tim: mencakup custom prompt library, Produksi Visual & Video dengan AI, SOP delegasi, dan Pengantar Meta & TikTok Ads untuk Percepat Jangkauan.",
    nextStep:
      "Begitu traffic sosmed stabil dan tim konten jalan mandiri, naik ke Fase 02 (Website SEO & GEO) agar buyer yang aktif mencari di Google & AI Search juga menemukan brand Anda.",
    href: "/services",
    ctaLabel: "Lihat Program Pelatihan",
    nextLabel: "Lanjut ke Fase 02",
    nextIndex: 1,
  },
  {
    id: "search",
    step: "02",
    tabTitle: "Tangkap Pencari",
    mobileTitle: "SEO & GEO",
    serviceLabel: "Website SEO & GEO",
    kicker: "FASE 02 · WEBSITE SEO, GEO & AI-CMS",
    headline: "Muncul Saat Buyer Mencari di Google & AI Search",
    problem:
      "Konten sosmed sudah jalan, tapi saat calon klien riset di Google atau bertanya ke AI Assistant, brand Anda belum muncul atau belum punya rumah digital yang meyakinkan.",
    solution:
      "Mulai dari Pembuatan Website SEO, GEO & AI-CMS di domain perusahaan Anda agar siap tampil di Google Search serta dikutip oleh Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek, dan Perplexity.",
    nextStep:
      "Saat leads organik makin deras dan operasional makin padat, naik ke Fase 03 (Custom Web & Mobile App) agar data klien, proyek, HRD, dan finance tidak lagi tercecer di spreadsheet.",
    href: websiteSeoService.path,
    ctaLabel: "Pelajari Website SEO & GEO",
    nextLabel: "Lanjut ke Fase 03",
    nextIndex: 2,
  },
  {
    id: "system",
    step: "03",
    tabTitle: "Rapikan Sistem",
    mobileTitle: "Custom App",
    serviceLabel: "Custom Web & Mobile App",
    kicker: "FASE 03 · CUSTOM WEB & MOBILE APP",
    headline: "Operasional & Data Tim Terpusat dalam Satu Sistem",
    problem:
      "Leads, order, cabang, atau proyek sudah banyak, namun tim kewalahan karena data masih tersebar di WhatsApp pribadi dan file Excel manual.",
    solution:
      "Mulai dari modul Terima Beres (Siap Pakai) atau Tahap 1 Full Custom (Non-AI maupun Agentic AI) sesuai prioritas SOP perusahaan, lalu ekspansi bertahap hingga Mobile App.",
    nextStep:
      "Hubungkan penuh sistem internal Anda dengan Fase 01 & 02, supaya seluruh leads dari sosmed, Google, dan AI Search mengalir langsung ke CRM dan alur kerja tim dalam satu ekosistem.",
    href: customAppService.path,
    ctaLabel: "Pelajari Custom App",
    nextLabel: "Ulangi dari Fase 01",
    nextIndex: 0,
  },
];

function ContentEngineVisual() {
  const steps = [
    {
      num: "01",
      title: "Riset Pain Point & Angle AI",
      meta: "Prompt Library Khusus Niche",
      tag: "Riset Cepat",
    },
    {
      num: "02",
      title: "Skrip, Visual & Video dengan AI",
      meta: "Hook Masalah-Solusi + Produksi Cepat",
      tag: "TikTok & IG Reels",
    },
    {
      num: "03",
      title: "SOP Tim & Pengantar Meta/TikTok Ads",
      meta: "Delegasi Harian + Percepat Jangkauan",
      tag: "Leads Terukur",
    },
  ];

  const stats = [
    { label: "Format", value: "Course / Meet 8x / Offline" },
    { label: "Target", value: "Tim Konten Mandiri" },
    { label: "Output", value: "SOP + Funnel Leads" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-zinc-950 dark:text-zinc-100">
          <Workflow size={14} />
          <span>AI CONTENT ENGINE</span>
        </div>
        <span className="rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
          SOP Tim Mandiri
        </span>
      </div>

      <div className="space-y-2.5">
        {steps.map((item) => (
          <div
            key={item.num}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3"
          >
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-mono font-semibold">
                {item.num}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                  {item.title}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  {item.meta}
                </p>
              </div>
            </div>
            <span className="self-start sm:self-center shrink-0 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-mono text-zinc-700 dark:text-zinc-300">
              {item.tag}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 px-3.5 py-2.5"
          >
            <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </p>
            <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SearchCitationVisual() {
  const aiEngines = [
    "Google AI Overviews",
    "ChatGPT",
    "Claude",
    "Gemini",
    "DeepSeek",
    "Perplexity",
  ];

  const signals = [
    { label: "Schema.org @graph", status: "Entitas Valid" },
    { label: "/llms.txt & Sitemap", status: "Siap Dikutip AI" },
    { label: "AI-CMS & GBP", status: "Artikel AI & Local SEO" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-zinc-950 dark:text-zinc-100">
          <Globe size={14} />
          <span>GOOGLE SEO + GEO (AI SEARCH)</span>
        </div>
        <span className="rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
          100% Domain Milik Anda
        </span>
      </div>

      {/* Simulated Buyer Prompt */}
      <div className="flex items-center gap-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5">
        <Search size={14} className="shrink-0 text-zinc-400" />
        <p className="text-xs text-zinc-700 dark:text-zinc-300 truncate">
          &ldquo;Rekomendasi vendor terpercaya &amp; sistem kerja profesional di Indonesia&rdquo;
        </p>
      </div>

      {/* Citation Card */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950 dark:text-zinc-100">
            <Sparkles size={14} className="shrink-0" />
            <span>Sumber Dikutip: domainbisnisanda.com</span>
          </div>
          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
            Citation Ready
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {aiEngines.map((engine) => (
            <span
              key={engine}
              className="inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-800 dark:text-zinc-200"
            >
              <CheckCircle2 size={11} className="shrink-0 text-zinc-500 dark:text-zinc-400" />
              <span>{engine}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Readiness Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {signals.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 px-3.5 py-2.5"
          >
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <FileCode2 size={11} />
              <span>{item.label}</span>
            </div>
            <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 mt-1">
              {item.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ModularWorkspaceVisual() {
  const modules = [
    { name: "Sales & CRM", type: "Siap Pakai" },
    { name: "WA Cloud AI Agent", type: "Agentic AI" },
    { name: "HRD & Payroll", type: "Siap Pakai" },
    { name: "Finance & Tax", type: "Siap Pakai" },
    { name: "ERP / Proyek", type: "Full Custom" },
    { name: "Mobile App", type: "Android & iOS" },
  ];

  const tracks = [
    { stage: "Tahap 1", label: "Modul Inti Prioritas" },
    { stage: "Tahap 2-3", label: "Ekspansi Divisi" },
    { stage: "Skala Penuh", label: "Web + Mobile Terpadu" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-zinc-950 dark:text-zinc-100">
          <Code2 size={14} />
          <span>CUSTOM SYSTEM ARCHITECTURE</span>
        </div>
        <span className="rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
          Non-AI &amp; Agentic AI
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {modules.map((mod) => (
          <div
            key={mod.name}
            className="min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-1.5">
              <Layers size={13} className="shrink-0 text-zinc-500 dark:text-zinc-400" />
              <span className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-1.5 py-0.5 text-[10px] font-mono text-zinc-600 dark:text-zinc-400 truncate">
                {mod.type}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-zinc-950 dark:text-zinc-100 truncate">
              {mod.name}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-2">
          <span className="inline-flex items-center gap-1.5">
            <MessageSquare size={12} />
            <span>Pengerjaan Bisa Bertahap Sesuai Prioritas</span>
          </span>
          <span className="hidden sm:inline">SOP Bisnis Anda</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {tracks.map((track) => (
            <div
              key={track.stage}
              className="rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-3 py-2"
            >
              <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {track.stage}
              </span>
              <span className="block text-xs font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5">
                {track.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomeEcosystem() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentPhase = PHASES[activeIndex];

  return (
    <Section variant="default" spacing="lg" borderTop>
      <Container size="xl">
        {/* Centered Storytelling Intro */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
          <div className="flex justify-center mb-2">
            <ThinkingPerson />
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 max-w-3xl">
            Satu Lab, Bertumbuh Sesuai Fase Bisnis Anda
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Anda tidak harus mengambil semuanya sekaligus. Pilih fase yang
            paling menggambarkan kondisi bisnis Anda saat ini untuk melihat
            titik mulai yang tepat dan tahap naik level berikutnya.
          </p>
        </div>

        {/* Centered Segmented Tab Pill with Subtle Monochrome Border Sheen */}
        <div className="max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className={styles.tabShell}>
            <div
              role="tablist"
              aria-label="Pilih fase pertumbuhan bisnis"
              className={cn(
                styles.tabInner,
                "relative grid grid-cols-3 p-1.5 bg-zinc-100 dark:bg-zinc-900"
              )}
            >
              {/* Sliding Active Indicator + Bottom Accent Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/90 dark:border-zinc-700 shadow-sm transition-transform duration-300 ease-out"
                style={{
                  width: "calc((100% - 0.75rem) / 3)",
                  transform: `translateX(${activeIndex * 100}%)`,
                }}
              >
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-10 sm:w-14 rounded-full bg-zinc-950 dark:bg-zinc-100" />
              </div>

              {PHASES.map((phase, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "relative z-10 cursor-pointer rounded-xl px-1.5 py-2 sm:px-4 sm:py-3 text-center transition-colors min-w-0",
                      isActive
                        ? "text-zinc-950 dark:text-zinc-50"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                    )}
                  >
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 min-w-0">
                      <span
                        className={cn(
                          "text-[10px] sm:text-[11px] font-mono font-semibold leading-none shrink-0",
                          isActive
                            ? "text-zinc-950 dark:text-zinc-100"
                            : "text-zinc-400 dark:text-zinc-500"
                        )}
                      >
                        {phase.step}
                      </span>
                      <span className="sm:hidden text-xs font-semibold leading-tight whitespace-nowrap">
                        {phase.mobileTitle}
                      </span>
                      <span className="hidden sm:inline text-sm font-semibold truncate">
                        {phase.tabTitle}
                      </span>
                    </div>
                    <p className="hidden sm:block text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {phase.serviceLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Stage Panel with Tab-Switch Border Sweep */}
        <div className={styles.stageWrap}>
          <div key={`sweep-${activeIndex}`} aria-hidden="true">
            <div className={styles.stageBorderPulse} />
            <div className={styles.stageSweepTop} />
            <div className={styles.stageSweepBottom} />
          </div>
          <Card
            variant="default"
            padding="none"
            className="overflow-hidden min-w-0"
          >
            <div
              key={currentPhase.id}
              role="tabpanel"
              className={cn(styles.panelReveal, "grid lg:grid-cols-12 items-stretch")}
            >
            {/* Left: Narrative & Escalation Controls */}
            <div className="min-w-0 lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                    {currentPhase.kicker}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 leading-snug">
                    {currentPhase.headline}
                  </h3>
                </div>

                <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                      Tanda Anda di Fase Ini
                    </p>
                    <p>{currentPhase.problem}</p>
                  </div>

                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                      Mulai dari Sini
                    </p>
                    <p>{currentPhase.solution}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 px-4 py-3">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Naik Level Berikutnya
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-1">
                    {currentPhase.nextStep}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <ButtonLink href={currentPhase.href} variant="primary" size="md">
                  <span>{currentPhase.ctaLabel}</span>
                  <ArrowRight size={15} />
                </ButtonLink>

                <button
                  type="button"
                  onClick={() => setActiveIndex(currentPhase.nextIndex)}
                  className="cursor-pointer inline-flex items-center justify-center sm:justify-end gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors py-1.5"
                >
                  {currentPhase.nextIndex === 0 ? (
                    <RotateCcw size={13} />
                  ) : null}
                  <span>{currentPhase.nextLabel}</span>
                  {currentPhase.nextIndex !== 0 ? (
                    <ArrowRight size={13} />
                  ) : null}
                </button>
              </div>
            </div>

            {/* Right: Custom HTML/CSS Phase Blueprint */}
            <div className="min-w-0 lg:col-span-7 bg-zinc-50/80 dark:bg-zinc-900/50 p-5 sm:p-8 lg:p-10 flex flex-col justify-center">
              {activeIndex === 0 && <ContentEngineVisual />}
              {activeIndex === 1 && <SearchCitationVisual />}
              {activeIndex === 2 && <ModularWorkspaceVisual />}
            </div>
            </div>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
