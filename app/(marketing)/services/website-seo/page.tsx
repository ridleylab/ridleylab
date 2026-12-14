import type { Metadata } from "next";
import WebsiteSeoHero from "@/components/sections/website-seo/hero";
import WebsiteSeoProblems from "@/components/sections/website-seo/problems";
import WebsiteSeoCmsDemo from "@/components/sections/website-seo/cms-demo";
import WebsiteSeoLiveShowcase from "@/components/sections/website-seo/live-showcase";
import WebsiteSeoSetupAndPricing from "@/components/sections/website-seo/setup-and-pricing";
import WebsiteSeoWorkflow from "@/components/sections/website-seo/workflow";
import WebsiteSeoCTA from "@/components/sections/website-seo/cta";
import ProgramFaqSection from "@/components/sections/shared/program-faq";
import JsonLd from "@/components/seo/json-ld";
import { websiteSeoService } from "@/config/programs";
import { getWebsitePortfolios } from "@/lib/portfolio";
import { buildMetadata } from "@/lib/seo/metadata";
import { getWebsiteSeoSchemaGraph } from "@/lib/seo/schema";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Pembuatan Website SEO, GEO (AI Search) & AI CMS untuk Bisnis & Brand",
  description:
    "Jasa pembuatan Website SEO, GEO (Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek, Perplexity) & AI-CMS di domain Anda. Setup Rp5-10jt, maintenance mulai Rp1jt/bln.",
  path: websiteSeoService.path,
  image: websiteSeoService.ogImage,
});

export default async function WebsiteSeoPage() {
  const websiteItems = await getWebsitePortfolios();

  return (
    <>
      <JsonLd data={getWebsiteSeoSchemaGraph()} />
      <WebsiteSeoHero />
      <WebsiteSeoProblems />
      <WebsiteSeoCmsDemo />
      <WebsiteSeoLiveShowcase
        items={websiteItems}
        variant="subtle"
        borderTop
        initialCount={3}
        showPortfolioLink
        showVideoDemo={false}
      />
      <WebsiteSeoSetupAndPricing />
      <WebsiteSeoWorkflow />
      <ProgramFaqSection
        title="Pertanyaan Seputar Website SEO, GEO & AI CMS"
        subtitle="Jawaban transparan mengenai kepemilikan domain, setup awal, optimasi AI Search (GEO), paket maintenance bulanan, dan Google Business Profile."
        faqs={websiteSeoService.faqs}
        variant="default"
      />
      <WebsiteSeoCTA />
    </>
  );
}
