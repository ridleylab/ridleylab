import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const steps = [
  {
    num: "01",
    label: "Sesi 01 - 02",
    title: "Audit Bisnis, Positioning & Strategi Funnel",
    description:
      "Memetakan penawaran jasa atau produk, profil calon klien, kendala akun saat ini, serta alur funnel TikTok dan Instagram menuju WhatsApp.",
  },
  {
    num: "02",
    label: "Sesi 03 - 04",
    title: "Prompt Library, Scripting & Produksi Visual & Video dengan AI",
    description:
      "Menyusun custom prompt sesuai karakter brand, skrip hook 30-60 detik, serta alur Produksi Visual & Video dengan AI agar tim bekerja jauh lebih cepat.",
  },
  {
    num: "03",
    label: "Sesi 05 - 06",
    title: "SOP Delegasi Tim, Funnel CTA & Pengantar Meta & TikTok Ads",
    description:
      "Menata SOP kerja harian dan optimasi profil/CTA agar tidak tergantung owner, ditambah Pengantar Meta & TikTok Ads untuk Percepat Jangkauan konten potensial.",
  },
  {
    num: "04",
    label: "Sesi 07 - 08",
    title: "Evaluasi Data Nyata & Optimasi Scale Up",
    description:
      "Membedah performa konten yang sudah tayang selama pelatihan, memperbaiki bagian yang bocor, dan mengunci ritme produksi jangka panjang.",
  },
];

export default function MentoringProgramFlow() {
  return (
    <Section variant="subtle" borderTop>
      <Container size="lg">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight mb-4">
            Dari Operasional Acak Menjadi Sistem Konten yang Bisa Jalan Bersama
            Tim
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Proses pendampingan dirancang agar tim tidak hanya memahami teori,
            tetapi memiliki SOP nyata yang berjalan setiap minggu.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800" />
          <div className="md:hidden absolute left-5 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800" />

          <div className="space-y-10">
            {steps.map((step, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <div
                  key={step.num}
                  className={`relative flex flex-col md:flex-row ${
                    isReversed ? "md:flex-row-reverse" : ""
                  } items-start md:items-center`}
                >
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 flex items-center justify-center text-xs font-semibold z-10 border-4 border-zinc-50 dark:border-zinc-950">
                    {step.num}
                  </div>
                  <div
                    className={`pl-14 md:pl-0 md:w-1/2 ${
                      isReversed ? "md:pl-14 text-left" : "md:pr-14 md:text-right"
                    }`}
                  >
                    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 mb-3">
                        {step.label}
                      </span>
                      <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
