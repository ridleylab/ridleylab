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
      className="pt-10 pb-14 md:pt-16 md:pb-24"
    >
      <Container size="xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Tech Lab Typographic Positioning */}
          <div className="lg:col-span-6">
            <div className="rise inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-700 dark:text-zinc-300 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-950 dark:bg-zinc-50" />
              <span>AI &amp; Digital Systems Lab</span>
            </div>

            <h1
              className="rise text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight leading-[1.06] text-zinc-950 dark:text-zinc-50 mb-6"
              style={{ animationDelay: "60ms" }}
            >
              RidleyLab.
              <span className="block text-zinc-500 dark:text-zinc-400 mt-1.5 text-3xl sm:text-4xl lg:text-[2.55rem] leading-[1.14]">
                Sistem AI Marketing, Website SEO &amp; Custom App.
              </span>
            </h1>

            <p
              className="rise text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mb-8"
              style={{ animationDelay: "120ms" }}
            >
              Kami membantu Bisnis &amp; Brand bertumbuh lewat tiga pilar terhubung:
              Pelatihan AI Social Media Marketing (Instagram &amp; TikTok), Website
              SEO &amp; GEO (AI Search) AI-CMS, serta pembuatan Custom Web &amp;
              Mobile App (Non-AI maupun Agentic AI) sesuai SOP tim Anda.
            </p>

            <div
              className="rise flex flex-col sm:flex-row gap-3.5 mb-9"
              style={{ animationDelay: "180ms" }}
            >
              <ButtonLink href="#pillars" variant="primary" size="lg">
                <span>Eksplorasi 3 Pilar</span>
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
              style={{ animationDelay: "240ms" }}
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
            <div className="relative w-full aspect-square max-w-[500px] mx-auto lg:ml-auto">
              <OrbitField />
            </div>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-3 mt-8 text-xs font-mono text-zinc-500 dark:text-zinc-400">
          <span className="h-6 w-px bg-zinc-300 dark:bg-zinc-700" />
          <span>Scroll untuk eksplorasi pilar</span>
        </div>
      </Container>
    </Section>
  );
}
