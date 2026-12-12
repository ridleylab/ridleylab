import { ArrowDownRight, CheckCircle2, Globe, MapPin, Sparkles } from "lucide-react";
import { websiteSeoService } from "@/config/programs";
import { getWhatsAppUrl } from "@/config/site";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";

export default function WebsiteSeoHero() {
  const whatsappUrl = getWhatsAppUrl(websiteSeoService.whatsappMessage);

  return (
    <Section
      variant="default"
      spacing="none"
      className="pt-8 pb-16 md:pt-12 md:pb-24"
    >
      <Container size="xl">
        <Breadcrumb
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: websiteSeoService.name, path: websiteSeoService.path },
          ]}
          className="mb-8"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT */}
          <div className="min-w-0 lg:col-span-7">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-zinc-950 dark:text-zinc-50 mb-5">
              Pembuatan Website SEO, GEO &amp; AI CMS untuk Bisnis &amp; Brand.
            </h1>

            <p className="text-base sm:text-lg font-medium text-zinc-900 dark:text-zinc-200 mb-3">
              {websiteSeoService.tagline}
            </p>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl mb-8">
              Kami membangun website cepat di domain milik perusahaan Anda
              dengan fondasi Technical SEO, Schema.org, GEO / AI SEO (agar mudah
              dikutip oleh Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek,
              dan Perplexity), setup Local SEO dasar (Google Business Profile),
              serta CMS berbasis AI disertai maintenance rutin setiap bulan.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mb-8">
              <ButtonLink href={whatsappUrl} external variant="primary" size="lg">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Ajukan Audit &amp; Konsultasi</span>
              </ButtonLink>
              <ButtonLink href="#investasi" variant="outline" size="lg">
                <span>Lihat Skema Investasi</span>
                <ArrowDownRight size={17} />
              </ButtonLink>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-xs">
              <div>
                <p className="text-zinc-500 dark:text-zinc-400">
                  Setup Awal (Sekali Bayar)
                </p>
                <p className="font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5 text-sm">
                  Rp5 – 10 juta
                </p>
              </div>
              <div>
                <p className="text-zinc-500 dark:text-zinc-400">
                  Langganan Maintenance
                </p>
                <p className="font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5 text-sm">
                  Mulai Rp1 jt / bulan
                </p>
              </div>
              <div>
                <p className="text-zinc-500 dark:text-zinc-400">
                  Kepemilikan Domain
                </p>
                <p className="font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5 text-sm">
                  100% Domain Milik Anda
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Monochrome AI-SEO Architecture Preview */}
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-6 sm:p-7 shadow-xl space-y-5">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2 min-w-0">
                  <Globe size={16} className="shrink-0 text-zinc-700 dark:text-zinc-300" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 truncate">
                    Arsitektur Website SEO, GEO &amp; AI-CMS
                  </span>
                </div>
                <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                  Google + AI Ready
                </span>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="shrink-0" />
                      Technical SEO, GEO &amp; Schema.org @graph
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      JSON-LD + GEO
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Metadata canonical, Sitemap XML, /llms.txt, dan struktur
                    jawaban ramah Google AI Overviews, ChatGPT, Claude, Gemini,
                    DeepSeek, dan Perplexity.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 flex items-center gap-1.5">
                      <Sparkles size={14} className="shrink-0" />
                      AI-Native CMS &amp; Live SERP Preview
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      Fair Use
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Draft artikel SEO, SEO Health Checklist, FAQ builder, dan
                    manajemen media.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 flex items-center gap-1.5">
                      <MapPin size={14} className="shrink-0" />
                      Local SEO, GBP &amp; Funnel WhatsApp
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      NAP + UTM
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Konsistensi data Google Business Profile, LocalBusiness schema,
                    dan CTA WA kontekstual.
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 pt-1">
                Semua berjalan di domain bisnis Anda dengan monitoring uptime,
                kecepatan, dan Google Search Console setiap bulan.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
