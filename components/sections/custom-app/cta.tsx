import { ArrowRight } from "lucide-react";
import { customAppService } from "@/config/programs";
import { getWhatsAppUrl } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";

export default function CustomAppCTA() {
  const whatsappUrl = getWhatsAppUrl(customAppService.whatsappMessage);

  return (
    <Section variant="inverted" spacing="md">
      <Container size="md" className="text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4 leading-tight">
          Ceritakan Alur Kerja Tim atau Referensi Aplikasi Anda
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          Tidak perlu menyiapkan dokumen teknis yang rumit. Jadwalkan obrolan
          singkat lewat WhatsApp untuk memetakan modul Tahap 1 dan kisaran
          biaya yang paling masuk akal bagi perusahaan Anda.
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
            href="/portfolio?tab=custom-app"
            variant="inverted-outline"
            size="lg"
            className="whitespace-nowrap"
          >
            <span>Lihat Semua Portofolio</span>
            <ArrowRight size={16} />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
