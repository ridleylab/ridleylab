import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { customAppService, programs, websiteSeoService } from "@/config/programs";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import OrbitField from "@/components/sections/home/orbit-field";

export default function HomeHero() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <Section
      variant="default"
      spacing="none"
      className="pt-8 pb-16 md:pt-12 md:pb-24"
    >
      <Container size="xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT: Tech Lab Typographic Positioning */}
          <div className="lg:col-span-6">
            <h1 className="rise text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight leading-[1.08] text-zinc-950 dark:text-zinc-50 mb-6">
              AI &amp; Digital Systems Lab untuk Bisnis &amp; Brand.
            </h1>

            <p
              className="rise text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mb-8"
              style={{ animationDelay: "90ms" }}
            >
              Kami membantu Bisnis &amp; Brand bertumbuh lewat tiga layanan
              utama: Pelatihan AI Social Media Marketing (Instagram &amp;
              TikTok), Pembuatan Website SEO &amp; GEO (AI Search) AI-CMS, serta
              pengembangan Custom Web &amp; Mobile App (Non-AI maupun Agentic
              AI) sesuai SOP tim Anda.
            </p>

            <div
              className="rise flex flex-col sm:flex-row gap-3.5 mb-9"
              style={{ animationDelay: "150ms" }}
            >
              <ButtonLink href="#pillars" variant="primary" size="lg">
                <span>Lihat 3 Layanan</span>
                <ArrowRight size={17} />
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl}
                external
                variant="outline"
                size="lg"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Konsultasi via WA</span>
              </ButtonLink>
            </div>

            <div
              className="rise grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800 max-w-xl text-xs"
              style={{ animationDelay: "210ms" }}
            >
              <Link href="/services" className="group block">
                <p className="text-zinc-500 dark:text-zinc-400">
                  01 · Pelatihan AI Sosmed
                </p>
                <p className="font-semibold text-zinc-950 dark:text-zinc-100 mt-1 group-hover:underline">
                  Mulai {programs.onlineCourse.priceFormatted}
                </p>
              </Link>
              <Link href={websiteSeoService.path} className="group block">
                <p className="text-zinc-500 dark:text-zinc-400">
                  02 · Website SEO &amp; GEO
                </p>
                <p className="font-semibold text-zinc-950 dark:text-zinc-100 mt-1 group-hover:underline">
                  Setup Rp5 - 10jt · Maint. Rp1jt/bln
                </p>
              </Link>
              <Link href={customAppService.path} className="group block">
                <p className="text-zinc-500 dark:text-zinc-400">
                  03 · Custom Web &amp; Mobile App
                </p>
                <p className="font-semibold text-zinc-950 dark:text-zinc-100 mt-1 group-hover:underline">
                  Mulai Rp12jt (Bisa Bertahap)
                </p>
              </Link>
            </div>
          </div>

          {/* RIGHT: Interactive HTML5 Canvas OrbitField */}
          <div className="lg:col-span-6">
            <div className="relative w-full h-[360px] sm:h-[430px] lg:h-[510px] xl:h-[540px]">
              <OrbitField />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
