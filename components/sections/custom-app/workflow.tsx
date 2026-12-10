import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { websiteSeoService } from "@/config/programs";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const STEPS = [
  {
    number: "01",
    title: "Diskusi SOP & Pemetaan Masalah",
    description:
      "Ceritakan alur kerja tim saat ini, spreadsheet atau demo referensi yang ada, siapa saja role penggunanya, serta modul yang paling mendesak.",
  },
  {
    number: "02",
    title: "Rencana Tahapan & Penawaran Jelas",
    description:
      "Kami menyusun peta modul (Tahap 1 dan lanjutan jika diperlukan), estimasi waktu, serta rincian biaya setup awal tanpa Anda harus membuat dokumen teknis.",
  },
  {
    number: "03",
    title: "Pengembangan & Uji Coba Bersama Tim",
    description:
      "Sistem dibangun bertahap dengan preview berkala agar tim operasional Anda dapat langsung menguji alur di skenario kerja nyata.",
  },
  {
    number: "04",
    title: "Peluncuran & Maintenance Berkelanjutan",
    description:
      "Aplikasi dipasang di domain resmi perusahaan, disertai garansi perbaikan bug, backup rutin, serta opsi maintenance bulanan agar sistem selalu terjaga.",
  },
];

export default function CustomAppWorkflow() {
  return (
    <Section variant="subtle" borderTop>
      <Container size="xl">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            Alur Kerja Terstruktur Tanpa Membebani Tim Anda
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Dari diskusi SOP hingga sistem dipakai operasional harian oleh tim
            internal maupun mitra di lapangan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="min-w-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 flex flex-col"
            >
              <span className="text-xs font-mono font-semibold text-zinc-400 dark:text-zinc-500 mb-3">
                LANGKAH {step.number}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-zinc-50 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Cross-pillar synergy strip */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50 mb-1.5">
              Sudah Siap Sistemnya, Ingin Sekalian Perkuat Akuisisi Leads?
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Sambungkan sistem aplikasi Anda dengan mesin traffic organik dari
              Pelatihan AI Social Media Marketing dan Website SEO &amp; GEO
              AI-CMS.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={websiteSeoService.path}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-zinc-500 transition-colors"
            >
              <span>{websiteSeoService.name}</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-zinc-500 transition-colors"
            >
              <span>Pelatihan AI Marketing</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
