import { Code2, Globe, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export default function HomeCTA() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <Section variant="inverted" spacing="lg">
      <Container size="lg" className="text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-white max-w-3xl mx-auto mb-5">
          Siap Mulai dari Pelatihan Tim, Website SEO &amp; GEO, atau Aplikasi
          Custom?
        </h2>

        <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Diskusikan kondisi tim dan target bisnis Anda saat ini. Kami bantu
          petakan titik masuk paling realistis, baik melatih tim sosial media,
          membangun website SEO &amp; GEO, maupun merancang Custom Web &amp; Mobile
          App.
        </p>

        <div className="flex flex-col sm:flex-row gap-3.5 justify-center mb-12">
          <ButtonLink href="/services" variant="inverted" size="lg">
            Eksplorasi Semua Layanan
          </ButtonLink>
          <ButtonLink
            href={whatsappUrl}
            external
            variant="inverted-outline"
            size="lg"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Konsultasi via WhatsApp</span>
          </ButtonLink>
        </div>

        <div className="border-t border-zinc-800 pt-8 grid sm:grid-cols-3 gap-6 text-zinc-400 text-sm">
          <div className="flex items-center justify-center gap-2">
            <Sparkles size={16} className="text-zinc-300" />
            <span>Pelatihan AI Social Media</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Globe size={16} className="text-zinc-300" />
            <span>Website SEO, GEO &amp; AI-CMS</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Code2 size={16} className="text-zinc-300" />
            <span>Custom Web &amp; Mobile App</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
