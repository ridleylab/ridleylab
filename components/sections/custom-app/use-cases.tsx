import { Building2, CalendarCheck2, MessageSquareCode, PackageCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const USE_CASES = [
  {
    icon: Building2,
    type: "Non-AI System · Web & Mobile App",
    title: "Manajemen Proyek Konstruksi & Portal Funder",
    description:
      "Portal login terpisah untuk Owner, Funder, Kontraktor, dan Admin. Mengelola jadwal proyek, nilai kontrak/RAB, upload foto progres lapangan, hingga modul escrow & bagi hasil bertahap.",
  },
  {
    icon: MessageSquareCode,
    type: "Agentic AI · WhatsApp Cloud API",
    title: "CRM Penjualan & AI Sales Agent",
    description:
      "Menyatukan chat masuk WhatsApp Cloud API dengan asisten AI yang melayani pertanyaan katalog & harga awal, mengisi form kualifikasi leads, lalu menerbitkan SPH dan Invoice otomatis.",
  },
  {
    icon: PackageCheck,
    type: "ERP Modular · Lintas Divisi",
    title: "Inventory, Vendor, HRD & Finance Terpusat",
    description:
      "Menggantikan file Excel terpisah antar divisi menjadi satu database: stok bahan baku, database pabrik/vendor, absensi & penggajian karyawan, hingga arus kas serta pajak.",
  },
  {
    icon: CalendarCheck2,
    type: "Web & Mobile Service Portal",
    title: "Sistem Booking, Klinik & Layanan Berulang",
    description:
      "Jadwal terapis/dokter/teknisi, riwayat kunjungan pelanggan, notifikasi pengingat jadwal via WhatsApp, serta laporan performa cabang yang bisa dipantau owner secara real-time.",
  },
];

export default function CustomAppUseCases() {
  return (
    <Section variant="subtle" borderTop>
      <Container size="xl">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            Contoh Penerapan Lintas Industri
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Setiap modul dirancang mengikuti cara kerja tim Anda di lapangan,
            baik untuk bisnis jasa, manufaktur, konstruksi, klinik, maupun
            perusahaan B2B.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} variant="default" padding="lg">
                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-zinc-950 dark:text-zinc-50 shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-1">
                      {item.type}
                    </p>
                    <h3 className="text-lg sm:text-xl font-semibold text-zinc-950 dark:text-zinc-50 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
