export const PORTFOLIO_INDUSTRY_OPTIONS: readonly string[] = [
  "Jasa Bangun Rumah & Kontraktor",
  "Arsitektur & Desain Interior",
  "Properti & Real Estate",
  "Konveksi, Garment & Apparel",
  "Fashion & Brand Lokal",
  "Skincare & Kosmetik",
  "Klinik Kecantikan & Estetika",
  "Klinik Kesehatan & Gigi",
  "Salon, Barbershop & Spa",
  "MUA & Wedding Organizer",
  "Event Organizer (EO)",
  "Fotografi, Videografi & Studio",
  "Desain Grafis & Branding",
  "Service Elektronik & Gadget",
  "Otomotif, Bengkel & Detailing",
  "Rental Mobil, Motor & Alat",
  "Tour, Travel & Penginapan",
  "Kuliner, Kafe & Catering",
  "Kursus, Bimbel & Les Privat",
  "Konsultan Bisnis, Hukum & Pajak",
  "Digital Marketing & IT Agency",
  "Percetakan, Packaging & Merchandise",
  "Cleaning Service & Laundry",
  "Logistik & Ekspedisi",
  "B2B Manufaktur & Supplier",
  "Personal Brand & Kreator",
  "Furniture, Mebel & Home Living",
  "Produk Makanan & Minuman Kemasan (F&B)",
  "Herbal, Suplemen & Kesehatan",
  "Retail, Toko & E-Commerce",
  "Toko HP, Gadget & Elektronik",
  "Perlengkapan Ibu, Bayi & Anak",
  "Olahraga, Gym & Wellness",
  "Pet Shop & Klinik Hewan",
  "Kerajinan, Hampers & Souvenir",
  "Pertanian, Perkebunan & Agribisnis",
];

export interface PortfolioItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  businessType: string;
  location: string;
  program: string;
  period: string;
  image: string;
  imageAlt: string;
  resultMetric: string;
  mentoringDetails: string;
  highlights: string[];
}

export function isOnlineMentoringProgram(program?: string | null): boolean {
  if (!program) return false;
  return /online mentoring|google meet|online course/i.test(program);
}

export function isOfflineMentoringProgram(program?: string | null): boolean {
  return !isOnlineMentoringProgram(program);
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    slug: "akara-cipta-karya",
    name: "Akara Cipta Karya",
    category: "Jasa Bangun Rumah",
    businessType: "Bisnis Jasa Bangun Rumah",
    location: "Yogyakarta",
    program: "Offline Mentoring 8x Pertemuan",
    period: "Mei 2026",
    image: "/images/portfolio/pelatihan-akara.png",
    imageAlt:
      "Dokumentasi sesi Offline Mentoring AI Social Media Marketing bersama tim Akara Cipta Karya di Yogyakarta",
    resultMetric: "Sistem konten & tim berjalan mandiri",
    mentoringDetails:
      "Offline mentoring dilaksanakan 8x pertemuan tatap muka di Yogyakarta untuk menyusun SOP riset konten arsitektur–bangun rumah, penulisan skrip TikTok/Reels berbasis AI, serta alur follow-up lead konsultasi proyek.",
    highlights: [
      "Setup workflow riset angle konten konstruksi berbasis AI",
      "SOP produksi mingguan untuk tim konten & editor internal",
      "Optimalisasi funnel bio TikTok & Instagram ke konsultasi WA",
    ],
  },
  {
    id: "2",
    slug: "zipzap-garment",
    name: "Zipzap Garment",
    category: "Konveksi & Fashion",
    businessType: "Bisnis Konveksi",
    location: "Jakarta",
    program: "Offline Mentoring 8x Pertemuan",
    period: "Juni 2026",
    image: "/images/portfolio/pelatihan-zipzap.png",
    imageAlt:
      "Sesi pendampingan sistem konten AI dan SOP tim bersama klien konveksi Zipzap Garment Jakarta",
    resultMetric: "Pipeline konten B2B konveksi lebih rapi",
    mentoringDetails:
      "Pendampingan 8x pertemuan untuk menata kalender konten penawaran konveksi B2B/korporat, template prompt AI untuk variasi skrip iklan organik, serta optimasi CTA konten penarik inquiry order B2B.",
    highlights: [
      "Bank ide konten showcase produksi konveksi B2B & retail",
      "Template prompt AI khusus penulisan skrip 30–60 detik",
      "Optimasi struktur CTA & penawaran B2B pada konten untuk memancing inquiry",
    ],
  },
  {
    id: "3",
    slug: "bisnis-jasa-interior",
    name: "Klien Bisnis Jasa Interior",
    category: "Jasa Interior",
    businessType: "Jasa Desain & Build Interior",
    location: "Yogyakarta",
    program: "Mentoring Intensif AI Marketing",
    period: "50 Hari Implementasi",
    image: "/images/home/proof-1.png",
    imageAlt:
      "Bukti peningkatan chat WhatsApp masuk 3x lipat dalam 50 hari pada klien jasa interior RidleyLab",
    resultMetric: "Chat masuk naik 3x lipat / 50 hari",
    mentoringDetails:
      "Perbaikan sudut pandang konten edukasi desain interior agar tidak hanya menampilkan foto, tapi memancing calon klien bertanya estimasi biaya dan jadwal survei via WhatsApp.",
    highlights: [
      "Riset pain point calon pemilik rumah dengan prompt AI",
      "Format video hook masalah-solusi dengan CTA survei lokasi",
      "Peningkatan chat WhatsApp berkualitas hingga 3x lipat",
    ],
  },
  {
    id: "4",
    slug: "umkm-fashion-lokal",
    name: "Klien Brand Fashion Lokal",
    category: "Konveksi & Fashion",
    businessType: "Brand Fashion & Apparel",
    location: "Indonesia",
    program: "Sistem Konten & Funnel AI",
    period: "50 Hari Implementasi",
    image: "/images/home/proof-2.png",
    imageAlt:
      "Bukti pertambahan 283 leads baru dalam 50 hari pada klien Brand Fashion Lokal binaan RidleyLab",
    resultMetric: "+283 leads baru dalam 50 hari",
    mentoringDetails:
      "Menyusun struktur skrip pendek yang memadukan storytelling produk dan penawaran jelas sehingga traffic dari FYP langsung terdorong mengirim pesan konsultasi.",
    highlights: [
      "Batch produksi skrip 2 minggu selesai dalam 1 sesi riset AI",
      "Penataan struktur penawaran & pin komentar penarik leads",
      "Penambahan 283+ kontak leads organik terukur dalam 50 hari",
    ],
  },
  {
    id: "5",
    slug: "brand-skincare-lokal",
    name: "Klien Brand Skincare Lokal",
    category: "Skincare & Kosmetik",
    businessType: "Brand Skincare Lokal",
    location: "Indonesia",
    program: "Workflow Tim Konten AI",
    period: "Evaluasi Pasca Mentoring",
    image: "/images/services/offline-mentoring-result-3.png",
    imageAlt:
      "Bukti kenaikan reach konten organik sebesar 180 persen pada brand skincare lokal klien RidleyLab",
    resultMetric: "Reach organik naik +180%",
    mentoringDetails:
      "Menstandarkan pola hook 3 detik pertama dan riset komentar audiens memakai AI sehingga konten edukasi bahan aktif lebih relevan dan mudah dibagikan.",
    highlights: [
      "Analisis komentar kompetitor dengan AI untuk bahan edukasi",
      "Struktur skrip edukatif yang tetap menggiring CTA produk",
      "Reach akun bertumbuh +180% dengan jadwal upload stabil",
    ],
  },
  {
    id: "6",
    slug: "personal-brand-mua",
    name: "Personal Brand MUA & Coach",
    category: "Personal Brand",
    businessType: "Personal Brand Profesional",
    location: "Indonesia",
    program: "Content Positioning & AI",
    period: "Pertumbuhan Organik",
    image: "/images/home/proof-4.png",
    imageAlt:
      "Bukti pertumbuhan akun dari nol hingga 6.500 lebih follower organik pada klien personal brand MUA",
    resultMetric: "0 → 6.500+ follower organik",
    mentoringDetails:
      "Membangun otoritas personal brand dari akun nol followers lewat topik portofolio kerja dan edukasi klien yang konsisten tanpa iklan berbayar.",
    highlights: [
      "Penentuan pilar konten khas personal brand jasa",
      "Produksi skrip cerita di balik layar yang cepat pakai AI",
      "Pertumbuhan 0 menuju 6.500+ followers relevan & inquiry DM",
    ],
  },
];

export interface WebsitePortfolioItem {
  id: string;
  slug: string;
  name: string;
  domain: string;
  url: string;
  industry: string;
  location: string;
  summary: string;
  highlights: string[];
  screenshot?: string;
}

export const websitePortfolioItems: WebsitePortfolioItem[] = [
  {
    id: "web-1",
    slug: "architextrue",
    name: "ARCHITEXTRUE",
    domain: "architextrue.com",
    url: "https://architextrue.com/",
    industry: "Kontraktor Arsitektur & Bangun Rumah",
    location: "Yogyakarta",
    summary:
      "Website showcase proyek dan layanan kontraktor bangun rumah mewah dengan struktur halaman layanan terindeks SEO lokal serta funnel konsultasi WhatsApp yang jelas.",
    highlights: [
      "Arsitektur halaman layanan & portofolio berfokus pencarian lokal",
      "Metadata, heading, dan struktur konten rapi untuk prospek high-ticket",
      "Alur konversi langsung ke konsultasi survei via WhatsApp",
    ],
  },
  {
    id: "web-2",
    slug: "citilex-asia",
    name: "CITILEX ASIA",
    domain: "citilex.asia",
    url: "https://citilex.asia/",
    industry: "Vendor Kaos & Polo Custom B2B",
    location: "Indonesia",
    summary:
      "Website katalog penawaran produksi kaos dan polo custom korporat, seminar, serta event yang dirancang menangkap pencarian B2B di mesin pencari secara organik.",
    highlights: [
      "Penataan halaman produk & paket harga yang ramah pencari B2B",
      "Struktur informasi spesifikasi bahan & QC untuk meyakinkan buyer",
      "Integrasi tombol penawaran & estimasi order langsung ke WhatsApp",
    ],
  },
  {
    id: "web-3",
    slug: "garmento",
    name: "Garmento (PT Nusa Garment Indonesia)",
    domain: "garmento.id",
    url: "https://garmento.id/",
    industry: "Produksi Apparel Skala Besar",
    location: "Jakarta & Yogyakarta",
    summary:
      "Website perusahaan manufaktur apparel skala besar yang menampilkan kapasitas pabrik, layanan kustomisasi massal, dan informasi dua lokasi operasional secara kredibel.",
    highlights: [
      "Struktur halaman jasa produksi skala korporat & instansi",
      "Kejelasan entitas bisnis & informasi dua lokasi (Jakarta & Yogyakarta)",
      "Fondasi SEO organik untuk mendatangkan inquiry pengadaan langsung",
    ],
  },
];

export interface AppPortfolioGalleryItem {
  src: string;
  title: string;
  caption?: string;
  module?: string;
}

export interface AppPortfolioItem {
  id: string;
  slug: string;
  name: string;
  industry: string;
  location: string;
  badgeLabel: string;
  program: string;
  period: string;
  image: string;
  imageAlt: string;
  resultMetric: string;
  summary: string;
  highlights: string[];
  videoUrl?: string;
  websiteUrl?: string;
  gallery: AppPortfolioGalleryItem[];
}

export const appPortfolioItems: AppPortfolioItem[] = [
  {
    id: "app-1",
    slug: "citilexasia-workspace",
    name: "CITILEXASIA Workspace",
    industry: "Konveksi, Garment & Apparel",
    location: "Jakarta",
    badgeLabel: "Agentic AI",
    program: "Custom Web App (ERP, CRM & Agentic AI)",
    period: "Live Production",
    image: "/images/portfolio/citilex-app/00-salesmodule-wa-cloud-ai-agent.png",
    imageAlt:
      "Tampilan aplikasi custom CITILEXASIA Workspace dengan WhatsApp Cloud API dan AI Sales Agent",
    resultMetric: "5 Modul ERP · 20 Layar + WA Cloud AI Agent",
    summary:
      "Aplikasi workspace internal custom untuk manufaktur apparel B2B yang menyatukan modul Sales, CRM, Materials, HRD, dan Finance dengan WhatsApp Cloud API serta AI Sales Agent otomatis, lengkap dengan kalkulator HPP, Visual Estimator, generator SPH dan Invoice PDF, hingga manajemen absensi, payroll, dan pajak.",
    highlights: [
      "Sales Module: Inbox WhatsApp Cloud API + AI Sales Agent, Leads Dashboard, Leads DB, Kalkulator HPP, Visual Estimator, SPH, Invoice, dan Sales Report",
      "CRM Module: Database klien beserta riwayat order serta Pipelines Kanban untuk memantau progres setiap proyek",
      "Materials Module: Database pabrik/vendor produksi dan pemantauan inventory bahan baku secara terpusat",
      "HRD Module: Employee Directory, Absensi & Cuti, Payroll otomatis, pipeline Rekrutmen, hingga administrasi Terminasi",
      "Finance Module: Pemantauan arus kas (Cashflow), pencatatan pengeluaran (Expenses), dan pengelolaan pajak (Tax)",
    ],
    videoUrl: "https://youtu.be/7aFSacnPGHs",
    websiteUrl: "https://citilex.asia/",
    gallery: [
      {
        src: "/images/portfolio/citilex-app/00-salesmodule-wa-cloud-ai-agent.png",
        module: "Sales",
        title: "Inbox WhatsApp Cloud API & AI Sales Agent",
        caption:
          "Inbox terpusat WhatsApp Cloud API dengan AI Sales Agent otomatis serta handoff mulus ke tim CS dan CRM.",
      },
      {
        src: "/images/portfolio/citilex-app/01-salesmodule-leads-dashboard.png",
        module: "Sales",
        title: "Sales & Leads Dashboard",
        caption:
          "Pantauan response time tim CS dan CRM, rasio konversi SPH ke Invoice, serta ringkasan pipeline leads bulanan.",
      },
      {
        src: "/images/portfolio/citilex-app/02-salesmodule-leads-database.png",
        module: "Sales",
        title: "Leads Database Terpusat",
        caption:
          "Basis data seluruh calon buyer beserta sumber prospek, status kualifikasi, dan riwayat tindak lanjut tim.",
      },
      {
        src: "/images/portfolio/citilex-app/03-salesmodule-kalkulator-hpp-hargajual.png",
        module: "Sales",
        title: "Kalkulator HPP & Simulasi Margin",
        caption:
          "Perhitungan biaya bahan baku, aksesoris, sablon/bordir, extra size, hingga rekomendasi harga jual berdasarkan target margin.",
      },
      {
        src: "/images/portfolio/citilex-app/04-salesmodule-kalkulator-visual-estimator-modal.png",
        module: "Sales",
        title: "Visual Estimator & AI Remove Background",
        caption:
          "Kanvas mockup produk multi-sisi dengan pemilih warna, scale ruler real-time, dan hapus latar gambar berbasis AI.",
      },
      {
        src: "/images/portfolio/citilex-app/05-salesmodule-SPH-quotations-form.png",
        module: "Sales",
        title: "Generator SPH / Quotations",
        caption:
          "Penyusunan Surat Penawaran Harga otomatis dari hasil kalkulasi kualifikasi leads menjadi PDF siap kirim.",
      },
      {
        src: "/images/portfolio/citilex-app/06-salesmodule-invoice-form.png",
        module: "Sales",
        title: "Generator Invoice & Tagihan",
        caption:
          "Pembuatan dokumen tagihan DP maupun pelunasan yang terhubung langsung dengan data transaksi klien.",
      },
      {
        src: "/images/portfolio/citilex-app/07-salesmodule-sales-report.png",
        module: "Sales",
        title: "Laporan Performa Penjualan",
        caption:
          "Rekapitulasi nilai omzet, jumlah penawaran masuk, dan efektivitas konversi setiap periode.",
      },
      {
        src: "/images/portfolio/citilex-app/08-crmmodule-client-database.png",
        module: "CRM",
        title: "Client Database & Riwayat Order",
        caption:
          "Direktori pelanggan aktif beserta detail perusahaan, kontak penanggung jawab, dan histori transaksi.",
      },
      {
        src: "/images/portfolio/citilex-app/09-crmmodule-pipelines-kanban.png",
        module: "CRM",
        title: "Pipelines Kanban Proyek",
        caption:
          "Papan kanban visual untuk memantau perpindahan status order dari tahap Sales hingga Delivery.",
      },
      {
        src: "/images/portfolio/citilex-app/10-materialsmodule-factory-database.png",
        module: "Materials",
        title: "Factory & Vendor Database",
        caption:
          "Daftar pabrik dan mitra produksi lengkap dengan kapasitas, spesialisasi pengerjaan, dan status kerja sama.",
      },
      {
        src: "/images/portfolio/citilex-app/11-materialsmodule-inventory.png",
        module: "Materials",
        title: "Manajemen Inventory & Stok Bahan",
        caption:
          "Pemantauan ketersediaan stok kain dan material produksi secara real-time agar bebas selisih.",
      },
      {
        src: "/images/portfolio/citilex-app/12-hrdmodule-employee.png",
        module: "HRD",
        title: "Employee Directory",
        caption:
          "Pusat data profil karyawan, jabatan, divisi, dan masa kerja seluruh anggota tim perusahaan.",
      },
      {
        src: "/images/portfolio/citilex-app/13-hrdmodule-attendance-leave.png",
        module: "HRD",
        title: "Absensi & Pengajuan Cuti",
        caption:
          "Pencatatan kehadiran harian, rekap keterlambatan, serta alur persetujuan cuti dan izin tim.",
      },
      {
        src: "/images/portfolio/citilex-app/14-hrdmodule-payroll.png",
        module: "HRD",
        title: "Penggajian (Payroll) Karyawan",
        caption:
          "Perhitungan gaji bulanan, komponen tunjangan, serta slip gaji yang terintegrasi dengan data absensi.",
      },
      {
        src: "/images/portfolio/citilex-app/15-hrdmodule-recruitment.png",
        module: "HRD",
        title: "Pipeline Rekrutmen Tim",
        caption:
          "Pelacakan kandidat pelamar kerja mulai dari tahap seleksi berkas hingga wawancara dan onboarding.",
      },
      {
        src: "/images/portfolio/citilex-app/16-hrdmodule-termination.png",
        module: "HRD",
        title: "Administrasi Offboarding & Terminasi",
        caption:
          "Dokumentasi proses pengunduran diri maupun penyelesaian masa kontrak karyawan secara tertib.",
      },
      {
        src: "/images/portfolio/citilex-app/17-financemodule-cashflow.png",
        module: "Finance",
        title: "Pemantauan Arus Kas (Cashflow)",
        caption:
          "Ringkasan pemasukan, arus keluar dana, dan posisi kas operasional perusahaan per periode.",
      },
      {
        src: "/images/portfolio/citilex-app/18-financemodule-expenses.png",
        module: "Finance",
        title: "Pencatatan Pengeluaran Operasional",
        caption:
          "Log pengeluaran harian dan biaya operasional per kategori lengkap dengan bukti dan persetujuan.",
      },
      {
        src: "/images/portfolio/citilex-app/19-financemodule-tax.png",
        module: "Finance",
        title: "Manajemen Pajak & Kepatuhan (Tax)",
        caption:
          "Pencatatan dan rekap kewajiban pajak perusahaan agar pelaporan keuangan siap diaudit kapan saja.",
      },
    ],
  },
];
