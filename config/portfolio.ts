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
    program: "Mentoring 8x Pertemuan",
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
      "Perbaikan sudut pandang konten edukasi desain interior agar tidak sekadar showcase foto, melainkan memancing calon klien bertanya estimasi biaya dan jadwal survei via WhatsApp.",
    highlights: [
      "Riset pain point calon pemilik rumah dengan prompt AI",
      "Format video hook masalah-solusi dengan CTA survei lokasi",
      "Peningkatan chat WhatsApp berkualitas hingga 3x lipat",
    ],
  },
  {
    id: "4",
    slug: "umkm-fashion-lokal",
    name: "Klien UMKM Fashion Lokal",
    category: "Konveksi & Fashion",
    businessType: "UMKM Fashion & Apparel",
    location: "Indonesia",
    program: "Sistem Konten & Funnel AI",
    period: "50 Hari Implementasi",
    image: "/images/home/proof-2.png",
    imageAlt:
      "Bukti pertambahan 283 leads baru dalam 50 hari pada klien UMKM Fashion binaan RidleyLab",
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
