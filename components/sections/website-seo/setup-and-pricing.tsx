import { AlertCircle, Check, Info, MapPin, ShieldAlert } from "lucide-react";
import { websiteSeoService } from "@/config/programs";
import { getWhatsAppUrl } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";

export default function WebsiteSeoSetupAndPricing() {
  const gbpWhatsappUrl = getWhatsAppUrl(
    websiteSeoService.gbpAddon.whatsappMessage
  );
  const setupWhatsappUrl = getWhatsAppUrl(websiteSeoService.whatsappMessage);

  return (
    <Section id="investasi" variant="default" borderTop>
      <Container size="xl">
        {/* SECTION HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
            SKEMA INVESTASI TRANSPARAN
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            Setup Awal di Domain Anda + Perawatan Bulanan
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Dua komponen biaya yang terpisah jelas: satu kali biaya setup awal
            untuk membangun fondasi &amp; instalasi di domain milik Anda, lalu
            langganan perawatan bulanan sesuai kebutuhan tim.
          </p>
        </div>

        {/* 1. SETUP AWAL CARD */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 sm:p-9 lg:p-10 mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-2">
                TAHAP 1 · SETUP AWAL (SEKALI BAYAR)
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3">
                Instalasi di Domain Milik Perusahaan Anda
              </h3>

              <div className="mb-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {websiteSeoService.setupPriceRange}
                </div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-1">
                  Sekali bayar · Ditagihkan terpisah di awal proyek
                </p>
              </div>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                {websiteSeoService.setupNote}
              </p>

              <ButtonLink
                href={setupWhatsappUrl}
                external
                variant="primary"
                className="w-full sm:w-auto whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Konsultasi &amp; Estimasi</span>
              </ButtonLink>
            </div>

            <div className="lg:col-span-7 min-w-0 space-y-5">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4">
                  Cakupan Setup Awal &amp; Local SEO Dasar
                </p>
                <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
                  {websiteSeoService.setupDeliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        className="shrink-0 mt-0.5 text-zinc-950 dark:text-zinc-100"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-5 py-4 flex items-start gap-3 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                <Info
                  size={16}
                  className="shrink-0 mt-0.5 text-zinc-700 dark:text-zinc-300"
                />
                <span>{websiteSeoService.setupGbpRequirement}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. MONTHLY SUBSCRIPTION TIERS */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-2">
            TAHAP 2 · LANGGANAN PERAWATAN BULANAN
          </p>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3">
            Mulai dari Rp1 jt/bulan. Pilih paket sesuai kebutuhan website Anda.
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Menjaga kesehatan server, CMS, keamanan, monitoring SEO, serta
            kapasitas AI-CMS dan pendampingan konten secara rutin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-10">
          {websiteSeoService.monthlyPlans.map((plan) => (
            <div
              key={plan.key}
              className={
                plan.highlighted
                  ? "min-w-0 rounded-3xl p-6 sm:p-8 bg-zinc-950 dark:bg-zinc-900 text-zinc-50 border border-zinc-800 dark:border-zinc-700 shadow-xl flex flex-col"
                  : "min-w-0 rounded-3xl p-6 sm:p-8 bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 border border-zinc-200 dark:border-zinc-800 flex flex-col"
              }
            >
              <div className="flex items-center justify-between gap-2 mb-4 min-h-5">
                <span
                  className={
                    plan.highlighted
                      ? "text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400"
                      : "text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400"
                  }
                >
                  {plan.highlighted
                    ? plan.highlightNote || "REKOMENDASI"
                    : "PAKET BULANAN"}
                </span>
              </div>

              <h4 className="text-2xl font-semibold tracking-tight mb-2">
                {plan.name}
              </h4>
              <p
                className={
                  plan.highlighted
                    ? "text-sm text-zinc-400 leading-relaxed mb-6"
                    : "text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6"
                }
              >
                {plan.audience}
              </p>

              <div className="mb-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-semibold tracking-tight">
                    {plan.priceFormatted}
                  </span>
                  <span
                    className={
                      plan.highlighted
                        ? "text-xs text-zinc-400"
                        : "text-xs text-zinc-500 dark:text-zinc-400"
                    }
                  >
                    {plan.priceUnit}
                  </span>
                </div>
              </div>

              <ul
                className={
                  plan.highlighted
                    ? "space-y-3 text-sm text-zinc-300 mb-8 flex-1"
                    : "space-y-3 text-sm text-zinc-700 dark:text-zinc-300 mb-8 flex-1"
                }
              >
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check size={16} className="shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <ButtonLink
                href={getWhatsAppUrl(plan.whatsappMessage)}
                external
                variant={plan.highlighted ? "inverted" : "primary"}
                size="lg"
                fullWidth
                className="whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Pilih {plan.name}</span>
              </ButtonLink>
            </div>
          ))}
        </div>

        {/* 3. GBP ADD-ON CARD */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 sm:p-8 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-2">
                <MapPin size={13} />
                <span>ADD-ON OPSIONAL · LOCAL SEO</span>
              </div>
              <h4 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-2">
                {websiteSeoService.gbpAddon.name}
              </h4>
              <p className="text-lg sm:text-xl font-semibold text-zinc-950 dark:text-zinc-100 mb-1">
                {websiteSeoService.gbpAddon.priceLabel}
              </p>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                {websiteSeoService.gbpAddon.priceNote}
              </p>

              <ButtonLink
                href={gbpWhatsappUrl}
                external
                variant="outline"
                size="sm"
                className="whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Tanya Add-on GBP</span>
              </ButtonLink>
            </div>

            <div className="lg:col-span-5 min-w-0">
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                {websiteSeoService.gbpAddon.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      size={15}
                      className="shrink-0 mt-0.5 text-zinc-900 dark:text-zinc-100"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 4. TRANSPARENCY & EXCLUSIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="min-w-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
            <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 mb-4 flex items-center gap-2">
              <AlertCircle size={17} className="shrink-0" />
              <span>Yang Perlu Anda Ketahui</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {websiteSeoService.goodToKnow.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
            <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 mb-4 flex items-center gap-2">
              <ShieldAlert size={17} className="shrink-0" />
              <span>Tidak Termasuk di Semua Paket</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {websiteSeoService.notIncluded.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-5 py-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 text-center leading-relaxed">
          {websiteSeoService.seoDisclaimer}
        </div>
      </Container>
    </Section>
  );
}
