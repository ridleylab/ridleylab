import { ArrowRight, Check, Info } from "lucide-react";
import { customAppService } from "@/config/programs";
import { getWhatsAppUrl } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";

export default function CustomAppPricing() {
  return (
    <Section id="investasi" variant="default" borderTop>
      <Container size="xl">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            Dua Skema Kerja Sama Sesuai Kesiapan Tim Anda
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Pilih sistem siap pakai dari modul RidleyLab yang tinggal
            disesuaikan dengan bisnis Anda, atau bangun aplikasi dari nol secara
            bertahap untuk alur kerja unik perusahaan.
          </p>
        </div>

        {/* 2 Pricing Schemes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mb-12">
          {customAppService.schemes.map((scheme) => {
            const schemeWaUrl = getWhatsAppUrl(scheme.whatsappMessage);
            const isHighlighted = scheme.highlighted;

            return (
              <div
                key={scheme.key}
                className={
                  isHighlighted
                    ? "rounded-3xl p-7 sm:p-9 bg-zinc-950 dark:bg-zinc-900 text-zinc-50 border border-zinc-800 dark:border-zinc-700 shadow-xl flex flex-col justify-between"
                    : "rounded-3xl p-7 sm:p-9 bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between"
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {scheme.name}
                    </h3>
                    <span
                      className={
                        isHighlighted
                          ? "rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-wider bg-zinc-800 text-zinc-200 border border-zinc-700"
                          : "rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-wider bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800"
                      }
                    >
                      {scheme.badge}
                    </span>
                  </div>

                  <div
                    className={
                      isHighlighted
                        ? "pb-6 border-b border-zinc-800 space-y-4"
                        : "pb-6 border-b border-zinc-200 dark:border-zinc-800 space-y-4"
                    }
                  >
                    <p
                      className={
                        isHighlighted
                          ? "text-sm text-zinc-300 leading-relaxed"
                          : "text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed"
                      }
                    >
                      {scheme.audience}
                    </p>

                    {scheme.readyModules && scheme.readyModules.length > 0 && (
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                          Modul siap pakai (tinggal disesuaikan):
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {scheme.readyModules.map((mod) => (
                            <span
                              key={mod}
                              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                            >
                              {mod}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Setup / Development */}
                  <div
                    className={
                      isHighlighted
                        ? "py-6 border-b border-zinc-800"
                        : "py-6 border-b border-zinc-200 dark:border-zinc-800"
                    }
                  >
                    <p
                      className={
                        isHighlighted
                          ? "text-xs text-zinc-400 mb-1"
                          : "text-xs text-zinc-500 dark:text-zinc-400 mb-1"
                      }
                    >
                      {scheme.setupPriceLabel}
                    </p>
                    <p className="text-3xl font-semibold tracking-tight">
                      {scheme.setupPriceRange}
                    </p>
                    <p
                      className={
                        isHighlighted
                          ? "text-xs text-zinc-400 mt-1"
                          : "text-xs text-zinc-500 dark:text-zinc-400 mt-1"
                      }
                    >
                      {scheme.setupNote}
                    </p>
                  </div>

                  {/* Monthly Maintenance */}
                  <div
                    className={
                      isHighlighted
                        ? "py-6 border-b border-zinc-800"
                        : "py-6 border-b border-zinc-200 dark:border-zinc-800"
                    }
                  >
                    <p
                      className={
                        isHighlighted
                          ? "text-xs text-zinc-400 mb-1"
                          : "text-xs text-zinc-500 dark:text-zinc-400 mb-1"
                      }
                    >
                      {scheme.monthlyPriceLabel}
                    </p>
                    <p className="text-2xl font-semibold tracking-tight">
                      {scheme.monthlyPriceRange}
                    </p>
                    <p
                      className={
                        isHighlighted
                          ? "text-xs text-zinc-400 mt-1"
                          : "text-xs text-zinc-500 dark:text-zinc-400 mt-1"
                      }
                    >
                      {scheme.monthlyNote}
                    </p>
                  </div>

                  <ul
                    className={
                      isHighlighted
                        ? "space-y-3 py-6 text-sm text-zinc-200"
                        : "space-y-3 py-6 text-sm text-zinc-700 dark:text-zinc-300"
                    }
                  >
                    {scheme.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check size={16} className="shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ButtonLink
                  href={schemeWaUrl}
                  external
                  variant={isHighlighted ? "inverted" : "primary"}
                  size="lg"
                  fullWidth
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Diskusi Kebutuhanmu</span>
                  <ArrowRight size={15} />
                </ButtonLink>
              </div>
            );
          })}
        </div>

        {/* Example Phased Breakdown */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-6 sm:p-8 mb-8">
          <div className="max-w-2xl mb-6">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-2">
              Contoh Skema Pengerjaan Bertahap untuk Full Custom Development
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Pada skema Full Custom Development, proyek berskala besar dengan
              banyak role user tidak harus dibayar sekaligus di depan. Anda
              bisa memulai dari modul prioritas di Tahap 1 agar sistem langsung
              dipakai tim, lalu membuka modul lanjutan saat bisnis bertumbuh.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <th className="py-3.5 px-5">Tahapan</th>
                  <th className="py-3.5 px-5">Contoh Cakupan Modul</th>
                  <th className="py-3.5 px-5 text-right whitespace-nowrap">
                    Kisaran Setup Awal
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {customAppService.phasedExamples.map((row) => (
                  <tr key={row.phase}>
                    <td className="py-4 px-5 font-semibold text-zinc-950 dark:text-zinc-100 whitespace-nowrap">
                      {row.phase}
                    </td>
                    <td className="py-4 px-5 text-zinc-600 dark:text-zinc-400">
                      {row.scope}
                    </td>
                    <td className="py-4 px-5 font-semibold text-zinc-950 dark:text-zinc-100 text-right whitespace-nowrap">
                      {row.estimate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Good to Know */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
          <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 mb-3 flex items-center gap-2">
            <Info size={16} className="shrink-0" />
            <span>Catatan Transparansi Harga &amp; Teknis</span>
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            {customAppService.goodToKnow.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-zinc-400 shrink-0" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
