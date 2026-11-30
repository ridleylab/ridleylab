import {
  FileCode2,
  Gauge,
  MapPinOff,
  MessageSquareOff,
  SearchX,
  Tags,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const commonGaps = [
  {
    icon: Tags,
    title: "Metadata & Heading Berantakan",
    description:
      "Title dan meta description kosong, duplikat antar halaman, atau memakai struktur H1 yang tidak menargetkan intent pencarian klien.",
  },
  {
    icon: FileCode2,
    title: "Tanpa Schema.org Terstruktur",
    description:
      "Mesin pencari dan AI Search kesulitan membaca identitas bisnis, layanan, harga, dan FAQ resmi karena tidak ada JSON-LD yang valid.",
  },
  {
    icon: Gauge,
    title: "PageSpeed Lambat & Berat di Mobile",
    description:
      "Calon klien menutup tab sebelum halaman selesai terbuka karena ukuran gambar tidak teroptimasi dan template berat.",
  },
  {
    icon: SearchX,
    title: "Blog Kosong Tanpa Riset Keyword",
    description:
      "Website hanya berisi profil statis atau artikel tanpa fokus kata kunci, sehingga gagal menangkap prospek yang aktif mencari solusi.",
  },
  {
    icon: MapPinOff,
    title: "Google Business Profile Tidak Sinkron",
    description:
      "Data nama, alamat, dan nomor telepon (NAP) berbeda antara website dan Google Maps, membuat sinyal Local SEO melemah.",
  },
  {
    icon: MessageSquareOff,
    title: "Funnel Konversi WhatsApp Lemah",
    description:
      "Sudah ada pengunjung masuk, tetapi alur penawaran tidak jelas dan tombol konsultasi tidak mengarahkan pesan kontekstual ke admin.",
  },
];

export default function WebsiteSeoProblems() {
  return (
    <Section variant="subtle" borderTop>
      <Container size="xl">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
            TEMUAN AUDIT LAPANGAN
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            Kenapa Banyak Website Bisnis Jasa Sepi Leads Organik?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Dari audit langsung terhadap website berbagai bisnis jasa—mulai dari
            agen properti, kontraktor, hingga vendor B2B—enam celah berikut
            hampir selalu muncul bersamaan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {commonGaps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="min-w-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 flex flex-col gap-3"
              >
                <div className="h-10 w-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-zinc-900 dark:text-zinc-100 shrink-0">
                  <Icon size={18} />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
