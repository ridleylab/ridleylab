import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { programs } from "@/config/programs";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const steps = [
  {
    number: "01",
    title: "Audit Website & Pembahasan Kebutuhan",
    description:
      "Kami meninjau kondisi website Anda saat ini (atau merancang struktur dari nol), memahami alur kerja tim, serta menetapkan estimasi setup awal secara transparan.",
  },
  {
    number: "02",
    title: "Arsitektur Website, Technical SEO & GBP Dasar",
    description:
      "Membangun halaman cepat mobile-first, metadata kanonikal, Schema.org @graph, sitemap, /llms.txt, redirect URL lama jika ada, serta perapian Google Business Profile.",
  },
  {
    number: "03",
    title: "Instalasi AI-CMS di Domain Anda & Handover",
    description:
      "Website dipasang di domain resmi perusahaan Anda lengkap dengan AI-CMS (editor artikel, Live SERP Preview, SEO Health Checklist) dan panduan pemakaian untuk tim.",
  },
  {
    number: "04",
    title: "Go-Live, Monitoring & Perawatan Bulanan",
    description:
      "Website aktif berjalan disertai pemantauan uptime, keamanan, kecepatan, Google Search Console, dan dukungan sesuai paket bulanan yang Anda pilih.",
  },
];

export default function WebsiteSeoWorkflow() {
  return (
    <Section variant="subtle" borderTop>
      <Container size="xl">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
            ALUR PENGERJAAN
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            Dari Audit Hingga Website Siap Berjalan Mandiri
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Proses terstruktur agar pemilik bisnis dan tim konten langsung
            paham apa yang dipasang di awal dan bagaimana perawatannya setiap
            bulan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {steps.map((step) => (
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

        {/* Ecosystem Synergy Strip */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-1.5">
              SINERGI EKOSISTEM RIDLEYLAB
            </p>
            <h3 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50 mb-1.5">
              Gabungkan Traffic Media Sosial + Penangkapan Leads Google SEO
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              TikTok &amp; Instagram membangun perhatian harian tim Anda,
              sedangkan Website SEO &amp; AI CMS menangkap prospek yang
              langsung mencari jasa Anda di Google.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={programs.onlineMentoring.path}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-zinc-500 transition-colors"
            >
              <span>{programs.onlineMentoring.name}</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href={programs.offlineMentoring.path}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-zinc-500 transition-colors"
            >
              <span>{programs.offlineMentoring.name}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
