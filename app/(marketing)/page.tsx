import HomeHero from "@/components/sections/home/hero";
import HomePillars from "@/components/sections/home/pillars";
import HomeEcosystem from "@/components/sections/home/ecosystem";
import HomePortfolioHighlight from "@/components/sections/home/portfolio-highlight";
import HomeCTA from "@/components/sections/home/cta";
import JsonLd from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { getHomeSchemaGraph } from "@/lib/seo/schema";
import {
  getAppPortfolios,
  getMentoringPortfolios,
  getWebsitePortfolios,
} from "@/lib/portfolio";
import { siteConfig } from "@/config/site";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: siteConfig.titleDefault,
  absoluteTitle: true,
  description: siteConfig.description,
  path: "/",
});

export default async function Page() {
  const [appPortfolios, websitePortfolios, mentoringPortfolios] =
    await Promise.all([
      getAppPortfolios(),
      getWebsitePortfolios(),
      getMentoringPortfolios(),
    ]);

  return (
    <>
      <JsonLd data={getHomeSchemaGraph()} />
      <HomeHero />
      <HomePillars />
      <HomeEcosystem />
      <HomePortfolioHighlight
        appPortfolios={appPortfolios}
        websitePortfolios={websitePortfolios}
        mentoringPortfolios={mentoringPortfolios}
      />
      <HomeCTA />
    </>
  );
}
