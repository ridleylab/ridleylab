import CourseHero from "@/components/sections/online-course/hero";
import CourseProblem from "@/components/sections/online-course/problem";
import CourseSolution from "@/components/sections/online-course/solution";
import CourseWhatYouGet from "@/components/sections/online-course/what-you-get";
import CourseOffer from "@/components/sections/online-course/offer";
import CourseCTA from "@/components/sections/online-course/cta";
import ProgramFaqSection from "@/components/sections/shared/program-faq";
import JsonLd from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { getProgramSchemaGraph } from "@/lib/seo/schema";
import { programs } from "@/config/programs";

const program = programs.onlineCourse;

export const metadata = buildMetadata({
  title: "Online Course Dasar AI Social Media Marketing (Belajar Mandiri)",
  description:
    "Kelas video belajar mandiri untuk perorangan dan pemula: fondasi riset konten, struktur skrip TikTok & Instagram dengan AI, dan template prompt dasar hanya Rp199.000 (tanpa pendampingan).",
  path: program.path,
  image: program.ogImage,
});

export default function Page() {
  return (
    <>
      <JsonLd data={getProgramSchemaGraph(program)} />
      <CourseHero />
      <CourseProblem />
      <CourseSolution />
      <CourseWhatYouGet />
      <CourseOffer />
      <ProgramFaqSection
        title="Pertanyaan Seputar Online Course"
        faqs={program.faqs}
        variant="default"
      />
      <CourseCTA />
    </>
  );
}
