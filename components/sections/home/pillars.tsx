import Link from "next/link";
import { ArrowRight, Code2, Globe, Sparkles } from "lucide-react";
import { customAppService, programs, websiteSeoService } from "@/config/programs";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const PILLARS = [
  {
    number: "01",
    icon: Sparkles,
    title: "Pelatihan AI Social Media Marketing",
    subtitle:
      "Bekali tim internal Anda riset konten, skrip TikTok/Reels & Instagram, serta funnel konversi berbasis AI agar produksi konten berjalan tanpa tergantung owner.",
    href: "/services",
    ctaLabel: "Bandingkan 3 Format",
    priceLabel: `${programs.onlineCourse.priceFormatted} - ${programs.offlineMentoring.priceFormatted}/tim`,
    chips: ["Online Course", "Google Meet 8x", "Tatap Muka 8x", "SOP & Funnel"],
    motif: "wave" as const,
  },
  {
    number: "02",
    icon: Globe,
    title: "Website SEO, GEO & AI-CMS",
    subtitle:
      "Bangun rumah digital berfondasi Technical SEO, AI-CMS, dan GEO / AI Search Optimization agar brand Anda muncul di Google, AI Overviews, ChatGPT, hingga Perplexity.",
    href: websiteSeoService.path,
    ctaLabel: "Lihat Paket Website",
    priceLabel: "Setup Rp5 - 10jt · Maintenance Rp1 - 2,5jt/bln",
    chips: ["Technical SEO", "GEO / AI Search", "Schema @graph", "AI-CMS"],
    motif: "grid" as const,
  },
  {
    number: "03",
    icon: Code2,
    title: "Custom Web & Mobile App",
    subtitle:
      "Kembangkan sistem internal sesuai SOP perusahaan: mulai aplikasi operasional standar (Non-AI) hingga workspace Agentic AI dan WhatsApp Cloud API.",
    href: customAppService.path,
    ctaLabel: "Lihat Solusi & Demo",
    priceLabel: "Terima Beres Rp12 - 15jt · Full Custom Bertahap",
    chips: ["Non-AI & ERP", "Agentic AI", "Web App", "Android & iOS"],
    motif: "orbit" as const,
  },
];

function PillarMotif({ variant }: { variant: "wave" | "grid" | "orbit" }) {
  if (variant === "wave") {
    return (
      <div
        aria-hidden="true"
        className="mt-6 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400"
      >
        <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1">
          Riset AI
        </span>
        <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1">
          Skrip Video
        </span>
        <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1">
          Leads WA
        </span>
      </div>
    );
  }

  if (variant === "grid") {
    return (
      <div
        aria-hidden="true"
        className="mt-6 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400"
      >
        <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1">
          Google SEO
        </span>
        <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1">
          AI Search
        </span>
        <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1">
          /llms.txt
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-6 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400"
    >
      <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1">
        Sales &amp; CRM
      </span>
      <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
      <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1">
        ERP Proyek
      </span>
      <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
      <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1">
        Mobile App
      </span>
    </div>
  );
}

export default function HomePillars() {
  return (
    <Section id="pillars" variant="subtle" spacing="lg" borderTop>
      <Container size="xl">
        {/* Section Eyebrow Bar (01 - 03) */}
        <div className="flex items-center justify-between gap-4 mb-6 text-xs font-mono uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
          <span>3 Pilar Layanan Utama</span>
          <div className="flex items-center gap-3">
            <span className="text-zinc-950 dark:text-zinc-100 font-semibold">
              01
            </span>
            <span className="h-px w-8 bg-zinc-300 dark:bg-zinc-700" />
            <span>03</span>
          </div>
        </div>

        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4">
            Tiga Fondasi Sistem Digital dalam Satu Lab
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Pilih titik mulai sesuai kebutuhan Bisnis &amp; Brand Anda saat ini,
            dari melatih tim konten hingga membangun sistem aplikasi perusahaan.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.number}
                href={pillar.href}
                className="group block h-full"
              >
                <Card
                  variant="default"
                  padding="lg"
                  interactive
                  className="h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
                        <Icon size={20} />
                      </div>
                      <span className="text-xs font-mono font-semibold text-zinc-400 dark:text-zinc-500">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 group-hover:underline decoration-zinc-400 underline-offset-4">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                      {pillar.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {pillar.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <PillarMotif variant={pillar.motif} />
                  </div>

                  <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Kisaran Investasi
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5">
                        {pillar.priceLabel}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 group-hover:bg-zinc-950 group-hover:text-white dark:group-hover:bg-zinc-50 dark:group-hover:text-zinc-950 transition-colors">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
