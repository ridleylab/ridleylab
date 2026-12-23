import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const phases = [
  {
    step: "Sesi 01 - 02",
    title: "Audit Bisnis & Strategi Funnel",
    description:
      "Memetakan penawaran jasa Anda, profil target klien, kendala akun sosial media saat ini, dan menyusun alur funnel TikTok dan Instagram menuju WhatsApp.",
  },
  {
    step: "Sesi 03 - 04",
    title: "Prompt Library, Scripting & Produksi Visual & Video dengan AI",
    description:
      "Membangun prompt khusus brand voice bisnis untuk riset angle dan skrip video pendek, dilanjutkan praktek Produksi Visual & Video dengan AI langsung bersama tim.",
  },
  {
    step: "Sesi 05 - 06",
    title: "SOP Delegasi Tim & Pengantar Meta & TikTok Ads",
    description:
      "Menyusun SOP delegasi harian dan optimasi profil/CTA agar tidak tergantung owner, plus Pengantar Meta & TikTok Ads untuk Percepat Jangkauan konten potensial.",
  },
  {
    step: "Sesi 07 - 08",
    title: "Evaluasi Data Nyata & Optimasi Scale Up",
    description:
      "Membedah data konten yang sudah tayang selama mentoring berjalan, memperbaiki bagian yang masih bocor, dan menetapkan ritme kerja jangka panjang.",
  },
];

export default function OnlineMentoringFlow() {
  return (
    <Section variant="default" borderTop>
      <Container size="lg">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            Roadmap Implementasi via Google Meet
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Bukan kelas webinar ramai-ramai. Seluruh 8 pertemuan berjalan fokus
            membangun mesin konten dan funnel leads untuk bisnis Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {phases.map((phase) => (
            <div
              key={phase.step}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-7"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 mb-4">
                {phase.step}
              </span>
              <h3 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50 mb-2.5">
                {phase.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
