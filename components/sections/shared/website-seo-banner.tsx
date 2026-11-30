import { ArrowRight, Check } from "lucide-react";
import { websiteSeoService } from "@/config/programs";
import { getWhatsAppUrl } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";

interface WebsiteSeoBannerProps {
  compact?: boolean;
  standaloneSection?: boolean;
  variant?: "default" | "subtle";
  borderTop?: boolean;
}

export default function WebsiteSeoBanner({
  compact = false,
  standaloneSection = false,
  variant = "default",
  borderTop = true,
}: WebsiteSeoBannerProps) {
  const whatsappUrl = getWhatsAppUrl(websiteSeoService.whatsappMessage);

  const cardContent = (
    <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-9 lg:p-10 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        <div className="lg:col-span-7 min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-2.5">
            INFRASTRUKTUR ORGANIK &amp; AI CMS
          </p>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 leading-snug">
            {compact
              ? "Sekalian Bangun Website SEO & AI CMS di Domain Anda?"
              : websiteSeoService.name}
          </h3>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5 max-w-2xl">
            {websiteSeoService.tagline}{" "}
            {compact
              ? "Banyak peserta mentoring juga merapikan website mereka yang belum terstruktur SEO—mulai dari metadata, Schema.org, Google Business Profile, hingga CMS berbasis AI."
              : "Layanan terpisah dari pelatihan media sosial: kami bangun dan kelola website berfondasi Technical SEO, Schema.org, Local SEO dasar, serta CMS berbasis AI langsung di domain perusahaan Anda."}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
            <li className="flex items-start gap-2">
              <Check size={15} className="shrink-0 mt-0.5" />
              <span>Instalasi di domain milik perusahaan Anda</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={15} className="shrink-0 mt-0.5" />
              <span>Technical SEO, Schema.org &amp; Local SEO GBP</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={15} className="shrink-0 mt-0.5" />
              <span>AI-CMS + Live SERP Preview &amp; SEO Checklist</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={15} className="shrink-0 mt-0.5" />
              <span>Perawatan &amp; pengawalan SEO berkelanjutan</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5 min-w-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Setup Awal (Sekali Bayar)
              </p>
              <p className="text-base sm:text-xl lg:text-[1.15rem] xl:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mt-1 whitespace-nowrap">
                {websiteSeoService.setupPriceRange}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Instalasi penuh di domain milik Anda
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Perawatan &amp; Layanan Bulanan
              </p>
              <p className="text-sm sm:text-lg lg:text-[1.05rem] xl:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mt-1 whitespace-nowrap">
                {websiteSeoService.monthlyStartingLabel}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Tersedia 3 paket: Fondasi, Fondasi + AI, &amp; Pertumbuhan
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <ButtonLink
              href={websiteSeoService.path}
              variant="primary"
              fullWidth
              className="whitespace-nowrap"
            >
              <span>Detail Website SEO</span>
              <ArrowRight size={15} />
            </ButtonLink>
            <ButtonLink
              href={whatsappUrl}
              external
              variant="outline"
              size="sm"
              fullWidth
              className="whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>Konsultasi &amp; Audit WA</span>
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );

  if (!standaloneSection) {
    return cardContent;
  }

  return (
    <Section variant={variant} borderTop={borderTop}>
      <Container size="xl">{cardContent}</Container>
    </Section>
  );
}
