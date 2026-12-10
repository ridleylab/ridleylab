import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { customAppService, websiteSeoService } from "@/config/programs";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const STAGES = [
  {
    step: "Tahap 01",
    title: "Pelatihan Tim & Sistem Konten",
    description:
      "Berangkat dari persoalan klasik tim konten yang buntu ide dan bergantung pada owner. Kami latih tim Anda memakai AI untuk produksi konten Instagram & TikTok yang rutin menarik inquiry.",
    outcome: "Traffic sosial media stabil & SOP tim konten rapi.",
    href: "/services",
    linkLabel: "Lihat Program Pelatihan",
  },
  {
    step: "Tahap 02",
    title: "Infrastruktur Website SEO & GEO",
    description:
      "Saat calon klien mencari solusi di Google maupun bertanya langsung ke ChatGPT, Gemini, dan Google AI Overviews, website perusahaan Anda tampil kredibel dengan dukungan AI-CMS mandiri.",
    outcome: "Menangkap buyer berintent tinggi dari pencarian organik & AI.",
    href: websiteSeoService.path,
    linkLabel: "Pelajari Website SEO & GEO",
  },
  {
    step: "Tahap 03",
    title: "Custom Web & Mobile App",
    description:
      "Ketika prospek dan proyek makin banyak, spreadsheet manual mulai kewalahan. Kami bangun sistem ERP, manajemen proyek, portal owner/funder, hingga CRM WhatsApp Cloud API sesuai SOP Anda.",
    outcome: "Operasional rapi, bisa Non-AI ataupun Agentic AI, bertahap sesuai prioritas.",
    href: customAppService.path,
    linkLabel: "Pelajari Custom App",
  },
];

export default function HomeEcosystem() {
  return (
    <Section variant="default" spacing="lg" borderTop>
      <Container size="xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-3">
              Peta Pertumbuhan Klien
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Satu Lab, Bertumbuh Sesuai Fase Bisnis Anda
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
            Anda tidak harus mengambil semuanya sekaligus. Banyak klien kami
            memulai dari pelatihan tim, lalu berlanjut ke website SEO hingga
            aplikasi operasional custom.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {STAGES.map((stage) => (
            <Card
              key={stage.step}
              variant="subtle"
              padding="lg"
              className="flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4">
                  {stage.step}
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3">
                  {stage.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                  {stage.description}
                </p>
              </div>

              <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
                <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Hasil: {stage.outcome}
                </p>
                <Link
                  href={stage.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 dark:text-zinc-100 hover:underline"
                >
                  <span>{stage.linkLabel}</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
