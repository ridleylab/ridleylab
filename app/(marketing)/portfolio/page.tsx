import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PortfolioContent from "@/components/portfolio/portfolio-content";
import WebsiteSeoLiveShowcase from "@/components/sections/website-seo/live-showcase";
import AppExplorer from "@/components/sections/custom-app/app-explorer";
import JsonLd from "@/components/seo/json-ld";
import {
  getAppPortfolios,
  getMentoringPortfolios,
  getWebsitePortfolios,
} from "@/lib/portfolio";
import { programs } from "@/config/programs";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPortfolioSchemaGraph } from "@/lib/seo/schema";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { VideoDemoButton } from "@/components/ui/video-demo-modal";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Portfolio Klien Pelatihan AI, Website SEO & GEO, dan Custom App",
  description: `Lihat dokumentasi hasil nyata dan portofolio klien program mentoring AI, website SEO & GEO, serta Custom Web & Mobile App ${siteConfig.name} untuk bisnis & brand di Indonesia.`,
  path: "/portfolio",
  image: "/og/portfolio",
});

export default async function PortfolioPage() {
  const [mentoringItems, websiteItems, appItems] = await Promise.all([
    getMentoringPortfolios(),
    getWebsitePortfolios(),
    getAppPortfolios(),
  ]);

  const flagshipApp = appItems[0];

  const whatsappUrl = getWhatsAppUrl(
    "Halo RidleyLab, saya sudah melihat portofolio klien di website dan ingin berkonsultasi untuk kebutuhan bisnis saya."
  );

  return (
    <>
      <JsonLd
        data={getPortfolioSchemaGraph(mentoringItems, websiteItems, appItems)}
      />

      <Section
        variant="default"
        spacing="none"
        className="pt-8 pb-16 md:pt-12 md:pb-20"
      >
        <Container size="xl">
          <Breadcrumb
            items={[
              { name: "Home", path: "/" },
              { name: "Portfolio", path: "/portfolio" },
            ]}
            className="mb-8"
          />

          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
              Portfolio Klien {siteConfig.name}
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed">
              Dokumentasi program pendampingan AI Social Media Marketing
              (Instagram &amp; TikTok), Website SEO, GEO &amp; AI-CMS yang sudah
              live, hingga sistem Custom Web &amp; Mobile App untuk operasional
              bisnis &amp; brand.
            </p>
            {(programs.onlineMentoring.youtubeDemoUrl ||
              programs.offlineMentoring.youtubeDemoUrl) && (
              <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                {programs.onlineMentoring.youtubeDemoUrl && (
                  <VideoDemoButton
                    variant="primary"
                    size="md"
                    buttonLabel="Cuplikan Online Mentoring"
                    modalTitle="Cuplikan Sesi Online Mentoring"
                    modalDescription="Suasana live share screen prompt AI & bedah funnel tim via Google Meet."
                    youtubeUrl={programs.onlineMentoring.youtubeDemoUrl}
                  />
                )}
                {programs.offlineMentoring.youtubeDemoUrl && (
                  <VideoDemoButton
                    variant="outline"
                    size="md"
                    buttonLabel="Cuplikan Offline Mentoring"
                    modalTitle="Cuplikan Workshop Offline Mentoring"
                    modalDescription="Dokumentasi pendampingan tatap muka langsung di lokasi bisnis klien."
                    youtubeUrl={programs.offlineMentoring.youtubeDemoUrl}
                  />
                )}
              </div>
            )}
          </div>

          <PortfolioContent items={mentoringItems} />
        </Container>
      </Section>

      <WebsiteSeoLiveShowcase
        id="website-seo"
        items={websiteItems}
        variant="subtle"
        borderTop
        enableLoadMore
        initialCount={6}
        title="Portfolio Website SEO, GEO & AI-CMS"
        subtitle="Website klien bisnis & brand (jasa, manufaktur, hingga B2B) yang sudah live, terindeks organik di Google Search, dan siap dikutip AI Search (GEO)."
      />

      {flagshipApp && (
        <AppExplorer
          app={flagshipApp}
          apps={appItems}
          id="custom-app"
          variant="default"
          borderTop
          heading={`Portfolio Custom App: ${flagshipApp.name}`}
          subtitle={flagshipApp.summary}
        />
      )}

      {/* Closing CTA Strip */}
      <Section variant="subtle" borderTop spacing="md">
        <Container size="xl">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-7 sm:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3">
              Ingin Membangun Sistem Seperti Portofolio di Atas?
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-7 leading-relaxed">
              Diskusikan kebutuhan tim Anda sekarang, mulai dari Mentoring AI
              Social Media, Website SEO &amp; GEO AI-CMS, hingga pembuatan Custom
              Web &amp; Mobile App sesuai SOP perusahaan Anda.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3.5">
              <ButtonLink href={whatsappUrl} external variant="primary" size="lg">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Konsultasi via WhatsApp</span>
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" size="lg">
                <span>Eksplorasi Semua Layanan</span>
                <ArrowRight size={16} />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
