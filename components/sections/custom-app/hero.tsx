import { ArrowDownRight, Bot, Code2, Cpu, Smartphone } from "lucide-react";
import { customAppService } from "@/config/programs";
import { getWhatsAppUrl } from "@/config/site";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";

export default function CustomAppHero() {
  const whatsappUrl = getWhatsAppUrl(customAppService.whatsappMessage);

  return (
    <Section
      variant="default"
      spacing="none"
      className="pt-8 pb-16 md:pt-12 md:pb-24"
    >
      <Container size="xl">
        <Breadcrumb
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: customAppService.name, path: customAppService.path },
          ]}
          className="mb-8"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT */}
          <div className="min-w-0 lg:col-span-7">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-zinc-950 dark:text-zinc-50 mb-5">
              Custom Web &amp; Mobile App untuk Bisnis &amp; Brand.
            </h1>

            <p className="text-base sm:text-lg font-medium text-zinc-900 dark:text-zinc-200 mb-3">
              {customAppService.tagline}
            </p>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl mb-8">
              Saat spreadsheet manual tidak lagi cukup menampung operasional
              proyek, cabang, dan prospek yang masuk, kami merancang sistem Web
              App maupun Mobile App (Android &amp; iOS) yang dibangun khusus
              mengikuti SOP perusahaan Anda. Bebas pilih antara sistem Non-AI
              yang stabil atau diperkuat Agentic AI di titik penjualan.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mb-8">
              <ButtonLink href={whatsappUrl} external variant="primary" size="lg">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Diskusi Kebutuhan via WA</span>
              </ButtonLink>
              <ButtonLink href="#showcase" variant="outline" size="lg">
                <span>Eksplorasi 20 Layar Demo</span>
                <ArrowDownRight size={17} />
              </ButtonLink>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-xs">
              <div>
                <p className="text-zinc-500 dark:text-zinc-400">
                  Terima Beres (Siap Pakai)
                </p>
                <p className="font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5 text-sm">
                  Setup Rp12 - 15 juta
                </p>
              </div>
              <div>
                <p className="text-zinc-500 dark:text-zinc-400">
                  Full Custom (Dari Nol)
                </p>
                <p className="font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5 text-sm">
                  Rp40 - 100 juta+
                </p>
              </div>
              <div>
                <p className="text-zinc-500 dark:text-zinc-400">
                  Maintenance Bulanan
                </p>
                <p className="font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5 text-sm">
                  Rp2 - 3 juta / bulan
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: System Architecture Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-6 sm:p-7 shadow-xl space-y-5">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2 min-w-0">
                  <Code2
                    size={16}
                    className="shrink-0 text-zinc-700 dark:text-zinc-300"
                  />
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 truncate">
                    Arsitektur Sistem Custom
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500 shrink-0">
                  Web + Mobile
                </span>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 flex items-center gap-1.5">
                      <Cpu size={14} className="shrink-0" />
                      Sistem Operasional Standar (Non-AI)
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      0 Biaya API
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Dashboard operasional, ERP, inventory, manajemen proyek,
                    sistem booking, HRD, finance, hingga portal klien &amp;
                    cabang.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 flex items-center gap-1.5">
                      <Bot size={14} className="shrink-0" />
                      Sistem Berbasis Agentic AI
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      WA Cloud API
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    AI Customer &amp; Sales Agent di WhatsApp, ekstraksi data
                    &amp; dokumen otomatis, kalkulasi penawaran cerdas, dan
                    asisten analitik.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 flex items-center gap-1.5">
                      <Smartphone size={14} className="shrink-0" />
                      Aplikasi Mobile Android &amp; iOS
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      Real-Time Sync
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Aplikasi lapangan, kurir, teknisi, atau portal klien yang
                    tersambung satu database dengan sistem web.
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 pt-1">
                Dibangun dengan kode khusus (bukan template statis) sehingga
                bebas di-scale bertahap mengikuti pertumbuhan tim.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
