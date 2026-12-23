import { FileCheck2, Search, Target, Workflow } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

const modules = [
  {
    icon: Search,
    title: "Riset Ide Konten dengan AI",
    description:
      "Dasar membaca kebutuhan audiens dan memetakan ide topik video pendek secara praktis menggunakan AI.",
  },
  {
    icon: Workflow,
    title: "Struktur Skrip Video Pendek",
    description:
      "Pola dasar penulisan hook, isi, dan ajakan bertindak (CTA) untuk konten TikTok dan Instagram.",
  },
  {
    icon: FileCheck2,
    title: "Template Prompt Dasar",
    description:
      "Kumpulan contoh prompt awal untuk membantu Anda berlatih membuat draf ide dan skrip sendiri.",
  },
  {
    icon: Target,
    title: "Checklist Profil & CTA Mandiri",
    description:
      "Panduan mandiri merapikan bio, highlight, dan arah kontak tanpa sesi audit langsung dari mentor.",
  },
];

export default function CourseWhatYouGet() {
  return (
    <Section variant="default" borderTop>
      <Container size="xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            Fondasi Belajar Mandiri Konten AI untuk Perorangan &amp; Pemula
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Cocok bagi Anda yang ingin mengenal dasarnya dulu dengan biaya
            ringan. Untuk pelatihan tim perusahaan, audit akun, Produksi Visual
            &amp; Video dengan AI, dan Pengantar Ads, pilih program In-House
            Mentoring.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {modules.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} variant="subtle" interactive padding="lg">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-950 dark:text-zinc-50 mb-6">
                  <Icon size={21} />
                </div>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
