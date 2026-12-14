import type { Metadata } from "next";
import CustomAppHero from "@/components/sections/custom-app/hero";
import CustomAppSolutionApproaches from "@/components/sections/custom-app/solution-approaches";
import AppExplorer from "@/components/sections/custom-app/app-explorer";
import CustomAppUseCases from "@/components/sections/custom-app/use-cases";
import CustomAppPricing from "@/components/sections/custom-app/pricing";
import CustomAppWorkflow from "@/components/sections/custom-app/workflow";
import CustomAppCTA from "@/components/sections/custom-app/cta";
import ProgramFaqSection from "@/components/sections/shared/program-faq";
import JsonLd from "@/components/seo/json-ld";
import { customAppService } from "@/config/programs";
import { getAppPortfolios } from "@/lib/portfolio";
import { buildMetadata } from "@/lib/seo/metadata";
import { getCustomAppSchemaGraph } from "@/lib/seo/schema";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: customAppService.metaTitle,
  description: customAppService.metaDescription,
  path: customAppService.path,
  image: customAppService.ogImage,
});

export default async function CustomAppPage() {
  const appItems = await getAppPortfolios();
  const flagshipApp = appItems[0];

  return (
    <>
      <JsonLd data={getCustomAppSchemaGraph()} />
      <CustomAppHero />
      <CustomAppSolutionApproaches />
      {flagshipApp && (
        <AppExplorer
          app={flagshipApp}
          apps={appItems}
          id="showcase"
          variant="default"
          borderTop
        />
      )}
      <CustomAppUseCases />
      <CustomAppPricing />
      <CustomAppWorkflow />
      <ProgramFaqSection
        title="Pertanyaan Seputar Custom Web & Mobile App"
        subtitle="Jawaban transparan mengenai pilihan Non-AI vs Agentic AI, skema pengerjaan bertahap, kepemilikan sistem, dan maintenance bulanan."
        faqs={customAppService.faqs}
        variant="default"
      />
      <CustomAppCTA />
    </>
  );
}
