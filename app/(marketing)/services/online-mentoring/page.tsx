import OnlineMentoringHero from "@/components/sections/online-mentoring/hero";
import OnlineMentoringWhy from "@/components/sections/online-mentoring/why-online";
import OnlineMentoringFlow from "@/components/sections/online-mentoring/program-flow";
import OnlineMentoringWhatYouGet from "@/components/sections/online-mentoring/what-you-get";
import OnlineMentoringResults from "@/components/sections/online-mentoring/results";
import OnlineMentoringCTA from "@/components/sections/online-mentoring/cta";
import ProgramFaqSection from "@/components/sections/shared/program-faq";
import WebsiteSeoBanner from "@/components/sections/shared/website-seo-banner";
import JsonLd from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { getProgramSchemaGraph } from "@/lib/seo/schema";
import { getMentoringPortfolios } from "@/lib/portfolio";
import { programs } from "@/config/programs";

const program = programs.onlineMentoring;

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "In-House Online Mentoring AI untuk Tim Bisnis & Perusahaan (Google Meet)",
  description:
    "In-House Training live 8x sesi via Google Meet bersama RidleyLab: Produksi Visual & Video dengan AI, SOP tim, dan Pengantar Meta & TikTok Ads untuk Percepat Jangkauan. Rp4.000.000/tim se-Indonesia.",
  path: program.path,
  image: program.ogImage,
});

export default async function OnlineMentoringPage() {
  const mentoringItems = await getMentoringPortfolios();

  return (
    <>
      <JsonLd data={getProgramSchemaGraph(program)} />
      <OnlineMentoringHero />
      <OnlineMentoringWhy />
      <OnlineMentoringFlow />
      <OnlineMentoringWhatYouGet />
      <OnlineMentoringResults items={mentoringItems} />
      <WebsiteSeoBanner compact standaloneSection variant="default" borderTop />
      <ProgramFaqSection
        title="Pertanyaan Seputar Online Mentoring"
        faqs={program.faqs}
        variant="subtle"
      />
      <OnlineMentoringCTA />
    </>
  );
}
