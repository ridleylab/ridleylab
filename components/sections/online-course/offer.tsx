import {
  CheckSquare,
  ClipboardList,
  Infinity as InfinityIcon,
  PlayCircle,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { programs } from "@/config/programs";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const deliverables = [
  {
    icon: PlayCircle,
    title: "10+ Video Materi Dasar",
    desc: "Rekaman terstruktur untuk belajar mandiri sesuai kecepatan Anda sendiri.",
  },
  {
    icon: Sparkles,
    title: "Template Prompt Dasar",
    desc: "Contoh prompt awal untuk latihan riset ide dan penulisan skrip pendek.",
  },
  {
    icon: ClipboardList,
    title: "Checklist Audit Mandiri",
    desc: "Daftar periksa dasar untuk merapikan profil TikTok dan Instagram Anda.",
  },
  {
    icon: CheckSquare,
    title: "Akses Mandiri 24/7",
    desc: "Tanpa jadwal kelas kaku, tanpa sesi live Google Meet maupun audit mentor.",
  },
  {
    icon: InfinityIcon,
    title: "Sekali Bayar",
    desc: "Tidak ada tagihan langganan bulanan untuk mengakses materi course dasar.",
  },
  {
    icon: RefreshCw,
    title: "Siap Naik ke Mentoring",
    desc: "Bila nanti sudah punya tim, Anda dapat lanjut ke In-House Mentoring 8x sesi.",
  },
];

export default function CourseOffer() {
  const program = programs.onlineCourse;

  return (
    <Section variant="inverted">
      <Container size="xl">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-5 leading-tight">
            Mulai Belajar Dasar AI Social Media dengan Sekali Bayar
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
            Pilihan hemat untuk perorangan dan pemula yang ingin memahami
            fondasi riset serta skrip konten AI secara mandiri.
          </p>

          <div className="inline-flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 rounded-2xl sm:rounded-full bg-white text-zinc-950 px-6 sm:px-7 py-3.5 shadow-lg max-w-full">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
              Investasi
            </span>
            <span className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {program.priceFormatted}
            </span>
            {program.priceUnit && (
              <span className="text-xs text-zinc-600">{program.priceUnit}</span>
            )}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {deliverables.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 text-center flex flex-col items-center hover:border-zinc-600 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 text-white flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
