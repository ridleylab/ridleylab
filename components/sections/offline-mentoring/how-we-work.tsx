import { CalendarCheck, Cpu, Target, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const pillars = [
  {
    icon: CalendarCheck,
    title: "In-House Training Terstruktur",
    description:
      "8 sesi tatap muka privat khusus 1 perusahaan agar seluruh tim mempraktekkan materi langsung tanpa hambatan teknis.",
  },
  {
    icon: Target,
    title: "Audit Bisnis & Strategi Funnel",
    description:
      "Analisis penawaran, posisi pasar, dan alur konten TikTok & Instagram ke WhatsApp sebelum produksi dimulai.",
  },
  {
    icon: Cpu,
    title: "Produksi Visual & Video dengan AI",
    description:
      "Tim dilatih menyusun prompt library, skrip video pendek, dan alur produksi visual/video dengan AI agar kerja jauh lebih cepat.",
  },
  {
    icon: TrendingUp,
    title: "Pengantar Ads & Evaluasi Data",
    description:
      "Pengantar Meta & TikTok Ads untuk Percepat Jangkauan konten potensial, disertai audit performa mingguan yang terukur.",
  },
];

export default function MentoringHowWeWork() {
  return (
    <Section variant="inverted">
      <Container size="xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-5 leading-tight">
            Bukan Kelas Teori Umum, Tapi In-House Training Langsung untuk Tim Anda.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Kami mendampingi tim internal perusahaan Anda membangun mesin konten
            dengan AI dari riset, produksi visual dan video, hingga distribusi
            dan evaluasi hasil.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 hover:border-zinc-600 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700 text-white flex items-center justify-center mb-5">
                  <Icon size={18} />
                </div>
                <h3 className="font-semibold text-base text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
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
