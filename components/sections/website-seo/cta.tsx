import { ArrowRight } from "lucide-react";
import { websiteSeoService } from "@/config/programs";
import { getWhatsAppUrl } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";

export default function WebsiteSeoCTA() {
  const whatsappUrl = getWhatsAppUrl(websiteSeoService.whatsappMessage);

  return (
    <Section variant="inverted" spacing="md">
      <Container size="md" className="text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4 leading-tight">
          Kirimkan URL Website atau Kebutuhan Bisnis Anda
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          Belum punya website atau sudah punya tapi SEO-nya masih minus?
          Diskusikan struktur kebutuhan dan alur kerja tim Anda untuk
          mendapatkan estimasi Setup Awal serta rekomendasi paket bulanan yang
          paling pas.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3.5">
          <ButtonLink
            href={whatsappUrl}
            external
            variant="inverted"
            size="lg"
            className="whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Konsultasi via WhatsApp</span>
          </ButtonLink>
          <ButtonLink
            href="/services"
            variant="inverted-outline"
            size="lg"
            className="whitespace-nowrap"
          >
            <span>Lihat Semua Layanan</span>
            <ArrowRight size={16} />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
