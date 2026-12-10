import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Globe, PlayCircle } from "lucide-react";
import type {
  AppPortfolioItem,
  PortfolioItem,
  WebsitePortfolioItem,
} from "@/config/portfolio";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

interface HomePortfolioHighlightProps {
  appPortfolios: AppPortfolioItem[];
  websitePortfolios: WebsitePortfolioItem[];
  mentoringPortfolios: PortfolioItem[];
}

export default function HomePortfolioHighlight({
  appPortfolios,
  websitePortfolios,
  mentoringPortfolios,
}: HomePortfolioHighlightProps) {
  const flagshipApp = appPortfolios[0];
  const topWebsites = websitePortfolios.slice(0, 3);
  const topMentoring = mentoringPortfolios.slice(0, 3);

  return (
    <Section variant="subtle" spacing="lg" borderTop>
      <Container size="xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-3">
              Portofolio Lintas Pilar
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Implementasi Nyata di Bisnis Klien
            </h2>
          </div>
          <ButtonLink href="/portfolio" variant="outline" size="md">
            <span>Lihat Semua Portofolio</span>
            <ArrowRight size={15} />
          </ButtonLink>
        </div>

        {/* Flagship App Showcase Card */}
        {flagshipApp && (
          <Card variant="default" padding="none" className="overflow-hidden mb-8">
            <div className="grid lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 bg-zinc-100 dark:bg-zinc-900/90 p-4 sm:p-6 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
                <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm">
                  <div className="flex items-center justify-between px-3.5 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
                      citilex.asia/app
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Live System
                    </span>
                  </div>
                  <div className="relative aspect-[16/9] w-full bg-zinc-100 dark:bg-zinc-900">
                    <Image
                      src={flagshipApp.image}
                      alt={flagshipApp.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <Badge variant="solid">{flagshipApp.badgeLabel}</Badge>
                    <Badge variant="outline">
                      {flagshipApp.gallery.length || 20} Layar Terhubung
                    </Badge>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3">
                    {flagshipApp.name}
                  </h3>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                    {flagshipApp.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {["Sales & WA AI", "CRM Kanban", "Materials", "HRD", "Finance"].map(
                      (mod) => (
                        <span
                          key={mod}
                          className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          {mod}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-zinc-200 dark:border-zinc-800">
                  <ButtonLink
                    href="/services/custom-app#showcase"
                    variant="primary"
                    size="md"
                  >
                    <span>Eksplorasi {flagshipApp.gallery.length || 20} Layar</span>
                    <ArrowRight size={15} />
                  </ButtonLink>
                  {flagshipApp.videoUrl && (
                    <ButtonLink
                      href={flagshipApp.videoUrl}
                      external
                      variant="outline"
                      size="md"
                    >
                      <PlayCircle size={15} />
                      <span>Demo Video (9m)</span>
                    </ButtonLink>
                  )}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Secondary Cross-Pillar Proof: Website SEO & Pelatihan AI */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Live Websites */}
          <Card variant="default" padding="lg">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  Pilar 02 · Production Websites
                </p>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50 mt-1">
                  Website SEO &amp; AI-CMS Aktif
                </h3>
              </div>
              <Link
                href="/services/website-seo"
                className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:underline"
              >
                Detail layanan
              </Link>
            </div>

            <div className="space-y-3">
              {topWebsites.map((site) => (
                <a
                  key={site.id}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 px-4 py-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Globe
                        size={14}
                        className="shrink-0 text-zinc-500 dark:text-zinc-400"
                      />
                      <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 truncate">
                        {site.domain || site.name}
                      </p>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                      {site.industry}
                    </p>
                  </div>
                  <ExternalLink
                    size={14}
                    className="shrink-0 text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-zinc-100 transition-colors"
                  />
                </a>
              ))}
            </div>
          </Card>

          {/* Pelatihan AI Mentoring Proof */}
          <Card variant="default" padding="lg">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  Pilar 01 · Client Training
                </p>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50 mt-1">
                  Portofolio Pelatihan AI Marketing
                </h3>
              </div>
              <Link
                href="/portfolio"
                className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:underline"
              >
                Lihat galeri
              </Link>
            </div>

            <div className="space-y-3">
              {topMentoring.map((item) => (
                <Link
                  key={item.id}
                  href="/portfolio"
                  className="group flex items-center gap-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-2.5 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                >
                  <div className="relative h-14 w-20 shrink-0 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {item.resultMetric || item.program}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
