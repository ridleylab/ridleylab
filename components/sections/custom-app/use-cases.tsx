import { Building2, CalendarCheck2, MessageSquareCode, PackageCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const USE_CASES = [
  {
    icon: Building2,
    type: "Non-AI System · Web & Mobile App",
    title: "Portal Operasional, Proyek & Monitoring Cabang",
    description:
      "Login terpisah untuk Owner, Manajemen, Mitra/Klien, dan Admin lapangan. Mengelola jadwal kerja, progres berkala, upload bukti foto, dokumen kontrak, hingga laporan antar cabang.",
  },
  {
    icon: MessageSquareCode,
    type: "Agentic AI · WhatsApp Cloud API",
    title: "CRM Penjualan & Otomasi Customer Service AI",
    description:
      "Menyatukan chat masuk WhatsApp Cloud API dengan asisten AI yang menjawab katalog & estimasi awal, mengisi kualifikasi prospek ke pipeline, lalu menerbitkan penawaran dan tagihan otomatis.",
  },
  {
    icon: PackageCheck,
    type: "ERP Modular · Lintas Divisi",
    title: "Inventory, Procurement, HRD & Keuangan Terpusat",
    description:
      "Menggantikan spreadsheet terpisah antar divisi menjadi satu sistem: stok gudang, database supplier/vendor, absensi & payroll karyawan, hingga arus kas serta laporan pajak.",
  },
  {
    icon: CalendarCheck2,
    type: "Web & Mobile Portal",
    title: "Sistem Booking, Member Portal & Aplikasi Mobile",
    description:
      "Cocok untuk klinik, jasa berulang, edukasi, rental, maupun distribusi: jadwal layanan, riwayat transaksi pelanggan, pengingat otomatis via WhatsApp, serta aplikasi Android dan iOS.",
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
