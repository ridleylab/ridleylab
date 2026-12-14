import { Metadata } from "next";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import PortfolioTabsHub from "@/components/portfolio/portfolio-tabs-hub";
import JsonLd from "@/components/seo/json-ld";
import {
  getAppPortfolios,
  getMentoringPortfolios,
  getWebsitePortfolios,
} from "@/lib/portfolio";
import {
  isOfflineMentoringProgram,
  isOnlineMentoringProgram,
} from "@/config/portfolio";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPortfolioSchemaGraph } from "@/lib/seo/schema";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Portfolio Klien Pelatihan AI, Website SEO & GEO, dan Custom App",
  description: `Lihat dokumentasi hasil nyata dan portofolio klien program Offline & Online Mentoring AI, Website SEO & GEO AI-CMS, serta Custom Web & Mobile App ${siteConfig.name} untuk bisnis & brand di Indonesia.`,
  path: "/portfolio",
  image: "/og/portfolio",
});

export default async function PortfolioPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Halo RidleyLab, saya tertarik dengan portofolio klien Anda dan ingin diskusi untuk bisnis saya."
  );

  const [mentoringItems, websiteItems, appItems] = await Promise.all([
    getMentoringPortfolios(),
    getWebsitePortfolios(),
    getAppPortfolios(),
  ]);

  const offlineItems = mentoringItems.filter((item) =>
    isOfflineMentoringProgram(item.program)
  );
  const onlineItems = mentoringItems.filter((item) =>
    isOnlineMentoringProgram(item.program)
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

          <div className="max-w-3xl mb-8">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 leading-tight">
              Portfolio Klien {siteConfig.name}
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed">
              Pilih kategori layanan di bawah untuk melihat studi kasus, demo
              video, dan implementasi nyata yang sesuai dengan kebutuhan bisnis
              atau brand Anda.
            </p>
          </div>

          <Suspense fallback={null}>
            <PortfolioTabsHub
              offlineItems={offlineItems}
              onlineItems={onlineItems}
              websiteItems={websiteItems}
              appItems={appItems}
            />
          </Suspense>
        </Container>
      </Section>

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
