import { Bot, Check, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const APPROACHES = [
  {
    icon: ShieldCheck,
    tag: "Operasional Murni · Tanpa Biaya API AI",
    title: "Aplikasi Bisnis Standar (Non-AI)",
    description:
      "Pilihan paling tepat untuk perusahaan yang fokus pada ketertiban data, kontrol hak akses multi-role, dan transparansi progres tanpa membutuhkan AI generatif di dalam alurnya.",
    bullets: [
      "Sistem manajemen proyek konstruksi & portal monitoring owner / funder",
      "ERP internal terpadu: inventory gudang, absensi HRD, payroll, & kas finance",
      "Integrasi payment gateway, Virtual Account, & pencatatan escrow / bagi hasil",
      "Stabil, deterministik, dan bebas biaya token AI bulanan",
    ],
  },
  {
    icon: Bot,
    tag: "Otomasi Cerdas · Terhubung WA Cloud API",
    title: "Aplikasi Berbasis Agentic AI",
    description:
      "Dirancang untuk bisnis yang ingin mempercepat respons penjualan dan memangkas pekerjaan berulang tim CS, sales, maupun estimator lewat AI yang terhubung ke database internal.",
    bullets: [
      "Inbox WhatsApp Cloud API resmi dengan AI Sales Agent 24 jam + handoff ke manusia",
      "Ekstraksi kualifikasi prospek otomatis menjadi form penawaran & invoice PDF",
      "Kalkulator HPP, simulasi margin, & Visual Estimator dengan AI remove background",
      "Aturan bisnis & harga tetap dikontrol penuh oleh database perusahaan Anda",
    ],
  },
];

export default function CustomAppSolutionApproaches() {
  return (
    <Section variant="subtle" borderTop>
      <Container size="xl">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            Bisa Non-AI Maupun Berbasis Agentic AI
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Tidak semua sistem perusahaan harus dipaksakan memakai AI. Kami
            membangun arsitektur yang benar-benar dibutuhkan oleh alur kerja tim
            Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          {APPROACHES.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                variant="default"
                padding="lg"
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="h-11 w-11 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-zinc-950 dark:text-zinc-50">
                      <Icon size={20} />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <ul className="space-y-3 pt-5 border-t border-zinc-200 dark:border-zinc-800 text-sm text-zinc-700 dark:text-zinc-300">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        className="shrink-0 mt-0.5 text-zinc-900 dark:text-zinc-100"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
