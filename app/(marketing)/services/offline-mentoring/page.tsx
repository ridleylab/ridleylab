import MentoringHero from "@/components/sections/offline-mentoring/hero";
import MentoringChallenges from "@/components/sections/offline-mentoring/challenges";
import MentoringHowWeWork from "@/components/sections/offline-mentoring/how-we-work";
import MentoringProgramFlow from "@/components/sections/offline-mentoring/program-flow";
import MentoringWhatYouGet from "@/components/sections/offline-mentoring/what-you-get";
import MentoringResults from "@/components/sections/offline-mentoring/results";
import MentoringDesignedFor from "@/components/sections/offline-mentoring/designed-for";
import MentoringCTA from "@/components/sections/offline-mentoring/cta";
import ProgramFaqSection from "@/components/sections/shared/program-faq";
import WebsiteSeoBanner from "@/components/sections/shared/website-seo-banner";
import JsonLd from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { getProgramSchemaGraph } from "@/lib/seo/schema";
import {
  getMentoringPortfolios,
} from "@/lib/portfolio";
import { isOfflineMentoringProgram } from "@/config/portfolio";
import { programs } from "@/config/programs";

const program = programs.offlineMentoring;

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "In-House Training & Offline Mentoring AI untuk Tim Bisnis & Perusahaan",
  description:
    "In-House Training & workshop tatap muka 8x sesi di lokasi bisnis Anda bersama RidleyLab: Produksi Visual & Video dengan AI, SOP tim, dan Pengantar Meta & TikTok Ads untuk Percepat Jangkauan. Mulai Rp4.500.000/tim.",
  path: program.path,
  image: program.ogImage,
});

export default async function Page() {
  const mentoringItems = await getMentoringPortfolios();
  const offlineItems = mentoringItems.filter((item) =>
    isOfflineMentoringProgram(item.program)
  );

  return (
    <>
      <JsonLd data={getProgramSchemaGraph(program)} />
      <MentoringHero />
      <MentoringChallenges />
      <MentoringHowWeWork />
      <MentoringProgramFlow />
      <MentoringWhatYouGet />
      <MentoringResults items={offlineItems} />
      <MentoringDesignedFor />
      <WebsiteSeoBanner compact standaloneSection variant="default" borderTop />
      <ProgramFaqSection
        title="Pertanyaan Seputar Offline Mentoring"
        faqs={program.faqs}
        variant="subtle"
      />
      <MentoringCTA />
    </>
  );
}
