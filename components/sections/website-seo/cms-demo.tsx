"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Folder,
  Image as ImageIcon,
  LayoutDashboard,
  Loader2,
  Lock,
  RotateCcw,
  Search,
  Sparkles,
  Tag,
  UploadCloud,
} from "lucide-react";
import { websiteSeoService } from "@/config/programs";
import { getWhatsAppUrl } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { VideoDemoButton } from "@/components/ui/video-demo-modal";
import { cn } from "@/lib/utils";

type DemoTab = "ai-brief" | "serp-seo" | "management";

interface NichePreset {
  id: string;
  label: string;
  topic: string;
  focusKeyword: string;
  audience: string;
  generatedTitle: string;
  generatedSlug: string;
  generatedDescription: string;
  headings: string[];
  faqSample: { question: string; answer: string };
  ctaLabel: string;
}

const nichePresets: NichePreset[] = [
  {
    id: "properti",
    label: "Agen Properti",
    topic:
      "Checklist Cara Mengecek Legalitas SHM & IMB Rumah Sebelum Beli Properti",
    focusKeyword: "cek legalitas rumah",
    audience: "Calon pembeli rumah pertama & investor properti keluarga",
    generatedTitle: "Cara Cek Legalitas SHM & IMB Rumah Sebelum Transaksi",
    generatedSlug: "cara-cek-legalitas-shm-imb-rumah-sebelum-beli",
    generatedDescription:
      "Panduan praktis cara cek legalitas rumah mulai dari keaslian SHM di BPN, PBG/IMB, hingga bebas sengketa sebelum tanda tangan AJB.",
    headings: [
      "Kenapa Pengecekan Legalitas Rumah Wajib Sebelum Booking Fee",
      "Cara Mengecek Keaslian Sertifikat (SHM/SHGB) Lewat Sentuh Tanahku & BPN",
      "Dokumen Pendukung yang Sering Terlewat: PBG/IMB, PBB & Pecah Sertifikat",
      "Alur Aman Pendampingan Notaris hingga Konsultasi Unit Siap Huni",
    ],
    faqSample: {
      question: "Berapa lama proses pengecekan keaslian sertifikat di BPN?",
      answer:
        "Pengecekan sertifikat melalui PPAT/Notaris di kantor BPN umumnya memakan waktu 1–3 hari kerja setelah berkas asli diverifikasi.",
    },
    ctaLabel: "Konsultasi Properti via WA",
  },
  {
    id: "kontraktor",
    label: "Kontraktor Bangun Rumah",
    topic:
      "Panduan Menghitung RAB Bangun Rumah 2 Lantai agar Tidak Overbudget",
    focusKeyword: "RAB bangun rumah",
    audience: "Pemilik kavling yang berencana membangun rumah tinggal",
    generatedTitle: "Panduan Hitung RAB Bangun Rumah 2 Lantai Anti Overbudget",
    generatedSlug: "panduan-hitung-rab-bangun-rumah-2-lantai",
    generatedDescription:
      "Pelajari komponen utama RAB bangun rumah, pembagian porsi material–tukang, dan cara menghindari pembengkakan biaya proyek.",
    headings: [
      "Komponen Utama RAB Bangun Rumah dari Pekerjaan Persiapan hingga Finishing",
      "Estimasi Porsi Biaya Struktur, Arsitektur, dan MEP secara Realistis",
      "3 Penyebab Proyek Sering Overbudget di Tengah Jalan & Cara Mencegahnya",
      "Checklist Kontrak Kerja Kontraktor & Jadwal Termin Pembayaran Aman",
    ],
    faqSample: {
      question: "Apakah RAB sebaiknya dibuat sebelum atau sesudah gambar kerja selesai?",
      answer:
        "RAB akurat disusun setelah gambar kerja arsitektur dan struktur final karena volume material dihitung langsung dari gambar detail.",
    },
    ctaLabel: "Ajukan Survei & RAB via WA",
  },
  {
    id: "konveksi",
    label: "Vendor Konveksi B2B",
    topic:
      "Cara Memilih Bahan Kaos & Polo Seragam Perusahaan agar Nyaman Dipakai",
    focusKeyword: "vendor kaos seragam",
    audience: "Tim HRD, pengadaan perusahaan, & panitia event korporat",
    generatedTitle: "Tips Pilih Bahan & Vendor Kaos Seragam Kerja Berkualitas",
    generatedSlug: "tips-pilih-bahan-vendor-kaos-seragam-kerja",
    generatedDescription:
      "Perbandingan Cotton Combed, Lacoste CVC, dan Dri-Fit plus checklist QC memilih vendor kaos seragam untuk event maupun kantor.",
    headings: [
      "Perbedaan Combed 24s, 30s, dan Lacoste Pique untuk Kebutuhan Kerja",
      "Menentukan Teknik Cetak: Sablon Plastisol, DTF, atau Bordir Komputer",
      "Checklist Quality Control 4 Tahap Sebelum Barang Dikirim ke Kantor",
      "Estimasi Lead Time Produksi Massal agar Tidak Meleset dari Tanggal Event",
    ],
    faqSample: {
      question: "Berapa minimal pemesanan untuk produksi seragam custom perusahaan?",
      answer:
        "Mayoritas vendor konveksi B2B menerima order mulai 24–50 pcs per desain dengan harga grosir bertingkat sesuai jumlah.",
    },
    ctaLabel: "Minta Penawaran via WA",
  },
];

const defaultSerpState = {
  title: "Cara Cek Legalitas SHM & IMB Rumah Sebelum Transaksi",
  focusKeyword: "cek legalitas rumah",
  slug: "cara-cek-legalitas-shm-imb-rumah-sebelum-beli",
  description:
    "Panduan praktis cara cek legalitas rumah mulai dari keaslian SHM di BPN, PBG/IMB, hingga bebas sengketa sebelum tanda tangan AJB.",
};

interface SamplePostRow {
  id: string;
  title: string;
  category: string;
  published: boolean;
  updatedAt: string;
}

const initialSamplePosts: SamplePostRow[] = [
  {
    id: "p1",
    title: "Cara Cek Legalitas SHM & IMB Rumah Sebelum Transaksi",
    category: "Panduan Pembeli",
    published: true,
    updatedAt: "Hari ini",
  },
  {
    id: "p2",
    title: "Perbandingan KPR Konvensional vs Syariah untuk Rumah Pertama",
    category: "Finansial Properti",
    published: true,
    updatedAt: "3 hari lalu",
  },
  {
    id: "p3",
    title: "Checklist Serah Terima Kunci Rumah Baru dari Developer",
    category: "Panduan Pembeli",
    published: false,
    updatedAt: "Draft",
  },
];

export default function WebsiteSeoCmsDemo() {
  const [activeTab, setActiveTab] = useState<DemoTab>("ai-brief");

  // Tab 1 state
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    nichePresets[0].id
  );
  const [isSimulating, setIsSimulating] = useState(false);
  const [generatedPresetId, setGeneratedPresetId] = useState<string>(
    nichePresets[0].id
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Tab 2 state
  const [serpTitle, setSerpTitle] = useState(defaultSerpState.title);
  const [serpKeyword, setSerpKeyword] = useState(defaultSerpState.focusKeyword);
  const [serpSlug, setSerpSlug] = useState(defaultSerpState.slug);
  const [serpDescription, setSerpDescription] = useState(
    defaultSerpState.description
  );

  // Tab 3 state
  const [samplePosts, setSamplePosts] =
    useState<SamplePostRow[]>(initialSamplePosts);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const currentPreset =
    nichePresets.find((p) => p.id === selectedPresetId) || nichePresets[0];
  const outputPreset =
    nichePresets.find((p) => p.id === generatedPresetId) || nichePresets[0];

  const handleSelectPreset = (id: string) => {
    setSelectedPresetId(id);
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsSimulating(true);
    timerRef.current = setTimeout(() => {
      setGeneratedPresetId(id);
      setIsSimulating(false);
    }, 350);
  };

  const handleSimulateGenerate = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsSimulating(true);
    timerRef.current = setTimeout(() => {
      setGeneratedPresetId(selectedPresetId);
      setIsSimulating(false);
    }, 450);
  };

  const seoChecks = useMemo(() => {
    const cleanTitle = serpTitle.trim();
    const cleanDesc = serpDescription.trim();
    const cleanKw = serpKeyword.trim().toLowerCase();
    const cleanSlug = serpSlug.trim().toLowerCase();

    return [
      {
        label: `Panjang Judul SEO (${cleanTitle.length}/60 karakter)`,
        ok: cleanTitle.length >= 25 && cleanTitle.length <= 65,
      },
      {
        label: `Panjang Meta Description (${cleanDesc.length}/155 karakter)`,
        ok: cleanDesc.length >= 100 && cleanDesc.length <= 165,
      },
      {
        label: "Focus keyword ada di Judul",
        ok: Boolean(cleanKw) && cleanTitle.toLowerCase().includes(cleanKw),
      },
      {
        label: "Focus keyword ada di Slug URL",
        ok:
          Boolean(cleanKw) &&
          (cleanSlug.includes(cleanKw.replace(/\s+/g, "-")) ||
            cleanSlug.includes(cleanKw.split(" ")[0] || "")),
      },
      {
        label: "Schema BlogPosting + FAQPage + OG Image aktif",
        ok: true,
      },
    ];
  }, [serpTitle, serpDescription, serpKeyword, serpSlug]);

  const passedChecks = seoChecks.filter((c) => c.ok).length;

  const toggleSamplePostStatus = (id: string) => {
    setSamplePosts((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              published: !row.published,
              updatedAt: !row.published ? "Baru diterbitkan" : "Draft",
            }
          : row
      )
    );
  };

  const demoWhatsappUrl = getWhatsAppUrl(
    "Halo RidleyLab, saya sudah mencoba simulasi AI-CMS di website dan ingin melihat demo live dengan topik bisnis saya."
  );

  return (
    <Section variant="default" borderTop id="demo-cms">
      <Container size="xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3 leading-tight">
              Coba Simulasi Tampilan AI-CMS
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Lihat bagaimana tim Anda nantinya membuat draf artikel SEO, menguji
              tampilan judul di Google lewat Live SERP Preview, dan mengelola
              konten dengan ringan, bersih, serta langsung di domain bisnis Anda.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <VideoDemoButton
              youtubeUrl={websiteSeoService.youtubeDemoUrl}
              buttonLabel="Tonton Video Demo AI-CMS"
              modalTitle="Video Demo AI-CMS RidleyLab"
              modalDescription="Tur langsung alur AI Article Brief, editor HTML SEO, Live Google SERP Preview, SEO Health Checklist, hingga manajemen media."
              variant="primary"
              size="md"
            />
          </div>
        </div>

        {/* Monochrome Browser Window Frame */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xl overflow-hidden">
          {/* Top Chrome + Tabs */}
          <div className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90 px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              </div>
              <div className="flex-1 md:flex-initial min-w-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1 flex items-center gap-1.5 text-[11px] font-mono text-zinc-600 dark:text-zinc-400">
                <Lock size={11} className="shrink-0 text-zinc-400" />
                <span className="truncate">domainanda.com/admin</span>
              </div>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="Simulasi fitur AI-CMS"
              className="flex flex-wrap gap-1.5"
            >
              {(
                [
                  { id: "ai-brief", label: "1. AI Brief → Artikel", icon: Sparkles },
                  { id: "serp-seo", label: "2. Live SERP & SEO", icon: Search },
                  { id: "management", label: "3. Kelola & Media", icon: LayoutDashboard },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap",
                      active
                        ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                        : "bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                    )}
                  >
                    <Icon size={13} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panel Content */}
          <div className="p-5 sm:p-7 lg:p-8">
            {/* TAB 1: AI BRIEF SIMULATION */}
            {activeTab === "ai-brief" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Input Panel */}
                <div className="min-w-0 lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 flex items-center gap-1.5">
                      <Sparkles size={14} />
                      <span>AI Article Brief</span>
                    </span>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      Pilih contoh bidang usaha
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {nichePresets.map((preset) => {
                      const active = selectedPresetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleSelectPreset(preset.id)}
                          className={cn(
                            "px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap",
                            active
                              ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                              : "bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400"
                          )}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                        Topik Artikel
                      </p>
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-zinc-900 dark:text-zinc-100 leading-relaxed">
                        {currentPreset.topic}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                        Focus Keyword
                      </p>
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-zinc-800 dark:text-zinc-200">
                        {currentPreset.focusKeyword}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                        Target Audiens
                      </p>
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-zinc-700 dark:text-zinc-300">
                        {currentPreset.audience}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isSimulating}
                    onClick={handleSimulateGenerate}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 whitespace-nowrap"
                  >
                    {isSimulating ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Sparkles size={14} />
                    )}
                    <span>
                      {isSimulating
                        ? "Menyusun Struktur Artikel..."
                        : "Simulasi Generate Artikel"}
                    </span>
                  </button>
                </div>

                {/* Right Simulated Output */}
                <div className="min-w-0 lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                      Pratinjau Output Editor + Metadata SEO
                    </span>
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                      Siap ditinjau &amp; Publish
                    </span>
                  </div>

                  {isSimulating ? (
                    <div className="py-16 text-center space-y-2 text-zinc-500 dark:text-zinc-400 text-xs">
                      <Loader2 size={20} className="animate-spin mx-auto" />
                      <p>Menyiapkan contoh struktur H2, metadata SEO, dan FAQ...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-4 space-y-1.5">
                        <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
                          /blog/{outputPreset.generatedSlug}
                        </p>
                        <p className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50">
                          {outputPreset.generatedTitle}
                        </p>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {outputPreset.generatedDescription}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                          Struktur Subheading H2 yang Dihasilkan
                        </p>
                        <ul className="space-y-2 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
                          {outputPreset.headings.map((h2, idx) => (
                            <li key={h2} className="flex items-start gap-2">
                              <span className="text-[11px] font-mono text-zinc-400 mt-0.5 shrink-0">
                                H2.{idx + 1}
                              </span>
                              <span>{h2}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-xs space-y-1">
                        <p className="font-semibold text-zinc-950 dark:text-zinc-100">
                          Draft FAQ Schema Otomatis: {outputPreset.faqSample.question}
                        </p>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {outputPreset.faqSample.answer}
                        </p>
                      </div>

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center px-3.5 py-2 rounded-xl bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-semibold whitespace-nowrap">
                          {outputPreset.ctaLabel}
                        </span>
                        <span className="text-[11px] text-zinc-400">
                          Simulasi interaktif client-side (AI live aktif di Paket
                          Fondasi + AI / Pertumbuhan)
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: LIVE SERP PREVIEW & SEO CHECKLIST */}
            {activeTab === "serp-seo" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Editable SEO Inputs */}
                <div className="min-w-0 lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                      Coba Ketik Judul &amp; Meta Artikel Bisnis Anda
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSerpTitle(defaultSerpState.title);
                        setSerpKeyword(defaultSerpState.focusKeyword);
                        setSerpSlug(defaultSerpState.slug);
                        setSerpDescription(defaultSerpState.description);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                    >
                      <RotateCcw size={11} />
                      <span>Reset Contoh</span>
                    </button>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <label
                        htmlFor="demo-seo-title"
                        className="font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                      >
                        Judul SEO (Meta Title)
                      </label>
                      <span className="text-zinc-500">
                        {serpTitle.trim().length}/60
                      </span>
                    </div>
                    <input
                      id="demo-seo-title"
                      type="text"
                      value={serpTitle}
                      onChange={(e) => setSerpTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="demo-seo-kw"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1"
                      >
                        Focus Keyword
                      </label>
                      <input
                        id="demo-seo-kw"
                        type="text"
                        value={serpKeyword}
                        onChange={(e) => setSerpKeyword(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="demo-seo-slug"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1"
                      >
                        Slug URL
                      </label>
                      <input
                        id="demo-seo-slug"
                        type="text"
                        value={serpSlug}
                        onChange={(e) => setSerpSlug(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-mono text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <label
                        htmlFor="demo-seo-desc"
                        className="font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                      >
                        Meta Description
                      </label>
                      <span className="text-zinc-500">
                        {serpDescription.trim().length}/155
                      </span>
                    </div>
                    <textarea
                      id="demo-seo-desc"
                      rows={3}
                      value={serpDescription}
                      onChange={(e) => setSerpDescription(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs sm:text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400 resize-none leading-relaxed"
                    />
                  </div>
                </div>

                {/* Live Google SERP + Checklist Output */}
                <div className="min-w-0 lg:col-span-6 space-y-5">
                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                        Live Google SERP Preview
                      </span>
                      <span className="text-[11px] text-zinc-500">
                        Update Real-Time
                      </span>
                    </div>

                    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-4 space-y-1">
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                        https://domainanda.com/blog/
                        {serpSlug.trim() || "slug-artikel"}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-blue-700 dark:text-blue-400 line-clamp-1">
                        {serpTitle.trim() ||
                          "Judul Artikel SEO Anda di Hasil Pencarian Google"}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                        {serpDescription.trim() ||
                          "Meta description ringkas agar calon klien tertarik mengklik artikel Anda di Google."}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                      <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                        SEO Health Checklist
                      </span>
                      <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                        {passedChecks}/{seoChecks.length} Terpenuhi
                      </span>
                    </div>

                    <ul className="space-y-2.5 text-xs">
                      {seoChecks.map((chk) => (
                        <li key={chk.label} className="flex items-start gap-2">
                          {chk.ok ? (
                            <CheckCircle2
                              size={15}
                              className="shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400"
                            />
                          ) : (
                            <AlertCircle
                              size={15}
                              className="shrink-0 mt-0.5 text-amber-500"
                            />
                          )}
                          <span
                            className={
                              chk.ok
                                ? "text-zinc-800 dark:text-zinc-200 font-medium"
                                : "text-zinc-500 dark:text-zinc-400"
                            }
                          >
                            {chk.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: MANAGEMENT & MEDIA */}
            {activeTab === "management" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Article Management Preview */}
                <div className="min-w-0 lg:col-span-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText size={14} />
                        <span>Manajemen Artikel &amp; Taksonomi</span>
                      </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 text-[11px] text-zinc-500">
                      <span className="inline-flex items-center gap-1">
                        <Folder size={12} /> Categories
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Tag size={12} /> Tags
                      </span>
                    </div>
                  </div>

                  <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {samplePosts.map((post) => (
                      <div
                        key={post.id}
                        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                            {post.title}
                          </p>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                            {post.category} · {post.updatedAt}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSamplePostStatus(post.id)}
                          title="Klik untuk simulasi ubah status Publish / Draft"
                          className={cn(
                            "px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors self-start sm:self-auto whitespace-nowrap",
                            post.published
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900"
                              : "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900"
                          )}
                        >
                          {post.published ? "Published (Klik ubah)" : "Draft (Klik publish)"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Media Gallery Preview */}
                <div className="min-w-0 lg:col-span-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 flex items-center gap-1.5">
                      <ImageIcon size={14} />
                      <span>Upload Media 1-Klik</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500">
                      <UploadCloud size={12} /> CDN
                    </span>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Admin tidak perlu repot buka tab baru: upload gambar Cover,
                    OG Image, maupun foto dalam artikel langsung di dalam
                    editor.
                  </p>

                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono truncate text-zinc-700 dark:text-zinc-300">
                        cover-artikel-properti.webp
                      </span>
                      <button
                        type="button"
                        onClick={() => setCopiedUrl((v) => !v)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 text-[11px] font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 shrink-0 whitespace-nowrap"
                      >
                        {copiedUrl ? <Check size={11} /> : <Copy size={11} />}
                        <span>{copiedUrl ? "Tersalin" : "Copy URL"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Demo CTA Bar */}
          <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              Ingin melihat <strong className="text-zinc-950 dark:text-zinc-100">demo CMS live langsung</strong> memakai contoh topik bisnis Anda?
            </p>
            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
              <VideoDemoButton
                youtubeUrl={websiteSeoService.youtubeDemoUrl}
                buttonLabel="Tonton Video Demo"
                modalTitle="Video Demo AI-CMS RidleyLab"
                modalDescription="Tur langsung alur AI Article Brief, editor HTML SEO, Live Google SERP Preview, SEO Health Checklist, hingga manajemen media."
                variant="outline"
                size="sm"
              />
              <ButtonLink
                href={demoWhatsappUrl}
                external
                variant="primary"
                size="sm"
                className="whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Jadwalkan Demo Live</span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
