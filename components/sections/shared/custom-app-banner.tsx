import { ArrowRight, Check } from "lucide-react";
import { customAppService } from "@/config/programs";
import { getWhatsAppUrl } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";

interface CustomAppBannerProps {
  standaloneSection?: boolean;
  variant?: "default" | "subtle";
  borderTop?: boolean;
}

export default function CustomAppBanner({
  standaloneSection = false,
  variant = "default",
  borderTop = true,
}: CustomAppBannerProps) {
  const whatsappUrl = getWhatsAppUrl(customAppService.whatsappMessage);

  const cardContent = (
    <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-9 lg:p-10 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        <div className="lg:col-span-7 min-w-0">
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 leading-snug">
            {customAppService.name}
          </h3>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5 max-w-2xl">
            {customAppService.tagline}{" "}Mulai dari dashboard operasional,
            sistem booking &amp; portal klien, ERP &amp; inventory, hingga CRM
            dengan WhatsApp Cloud API dan otomasi AI.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
            <li className="flex items-start gap-2">
              <Check size={15} className="shrink-0 mt-0.5" />
              <span>Pilihan sistem Non-AI maupun Agentic AI</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={15} className="shrink-0 mt-0.5" />
              <span>Web App &amp; Mobile App (Android &amp; iOS)</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={15} className="shrink-0 mt-0.5" />
              <span>Bisa dikerjakan bertahap sesuai prioritas modul</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={15} className="shrink-0 mt-0.5" />
              <span>Garansi bug &amp; opsi maintenance bulanan</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5 min-w-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Terima Beres (Sistem Siap Pakai)
              </p>
              <p className="text-base sm:text-xl lg:text-[1.15rem] xl:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mt-1 whitespace-nowrap">
                Setup Rp12 - 15 juta
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Sales &amp; CRM, WA AI, HRD, Finance · Maint. Rp2 - 3jt/bln
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Full Custom Development (Dari Nol)
              </p>
              <p className="text-sm sm:text-lg lg:text-[1.05rem] xl:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mt-1 whitespace-nowrap">
                Rp40 - 100 juta+ (Bertahap)
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Maintenance opsional Rp2 - 3 juta / bulan
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <ButtonLink
              href={customAppService.path}
              variant="primary"
              fullWidth
              className="whitespace-nowrap"
            >
              <span>Detail Custom App &amp; Demo</span>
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
              <span>Diskusi SOP via WA</span>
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
