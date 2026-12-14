import { siteConfig } from "./site";

export interface ProgramFaq {
  question: string;
  answer: string;
}

export interface ProgramItem {
  key: "onlineCourse" | "onlineMentoring" | "offlineMentoring";
  slug: "online-course" | "online-mentoring" | "offline-mentoring";
  path: string;
  name: string;
  fullName: string;
  serviceType: string;
  description: string;
  price: number;
  priceFormatted: string;
  priceDisplayNumber: string;
  priceUnit: string;
  sessions?: string;
  courseMode: "online" | "onsite";
  ogImage: string;
  youtubeDemoUrl?: string;
  badge: string;
  ctaLabel: string;
  whatsappMessage: string;
  features: string[];
  faqs: ProgramFaq[];
}

export interface ProgramComparisonRow {
  aspect: string;
  onlineCourse: string;
  onlineMentoring: string;
  offlineMentoring: string;
}

export const programs: Record<ProgramItem["key"], ProgramItem> = {
  onlineCourse: {
    key: "onlineCourse",
    slug: "online-course",
    path: "/services/online-course",
    name: "Online Course",
    fullName: "Online Course Pelatihan AI Social Media Marketing",
    serviceType: "AI Social Media Marketing Online Course",
    description:
      "Program belajar mandiri Pelatihan AI Social Media Marketing untuk riset konten, pembuatan skrip, dan alur konversi otomatis di TikTok dan Instagram.",
    price: 199000,
    priceFormatted: "Rp199.000",
    priceDisplayNumber: "199.000",
    priceUnit: "",
    courseMode: "online",
    ogImage: "/og/online-course",
    badge: "BELAJAR MANDIRI",
    ctaLabel: "Download Online Course",
    whatsappMessage:
      "Halo RidleyLab, saya tertarik dengan program Online Course AI Social Media Marketing (Rp199.000). Boleh info cara aksesnya?",
    features: [
      "10+ modul video terstruktur",
      "Template & struktur AI konten",
      "Funnel & conversion system",
      "SOP dasar tim konten",
    ],
    faqs: [
      {
        question: "Berapa harga online course?",
        answer: `${siteConfig.name} menyediakan Online Course dengan harga Rp199.000 sekali bayar.`,
      },
      {
        question: "Apa yang dipelajari dalam online course ini?",
        answer:
          "Materi mencakup riset konten dengan AI, pembuatan skrip, alur konversi otomatis di TikTok dan Instagram, serta SOP operasional untuk bisnis & brand.",
      },
      {
        question: "Apakah online course cocok untuk pemula?",
        answer:
          "Ya. Materi dirancang agar mudah dipahami oleh pemula maupun pelaku bisnis yang ingin membangun sistem kerja yang lebih baik.",
      },
      {
        question: "Apakah online course cocok untuk pemilik bisnis & brand?",
        answer:
          "Ya. Materi sangat relevan untuk bisnis & brand yang ingin membangun sistem konten, SOP, workflow, dan operasional yang lebih efisien.",
      },
      {
        question: "Apakah saya harus memiliki tim terlebih dahulu?",
        answer:
          "Tidak. Materi dapat dipelajari baik oleh pemilik bisnis yang bekerja sendiri maupun yang sudah memiliki tim.",
      },
      {
        question: "Apakah materi membahas sistem konten?",
        answer:
          "Ya. Pelatihan AI Social Media Marketing ini sangat berfokus pada sistem pembuatan konten otomatis yang konsisten dan terukur.",
      },
      {
        question: "Apakah materi membahas SOP bisnis?",
        answer:
          "Ya. Peserta akan memahami pentingnya SOP dan bagaimana SOP membantu operasional bisnis berjalan lebih rapi.",
      },
      {
        question: "Apakah materi membahas penggunaan AI?",
        answer:
          "Ya. Course membahas implementasi AI untuk membantu efisiensi kerja, produksi konten, dan proses operasional bisnis.",
      },
      {
        question: "Apakah online course bisa diakses kapan saja?",
        answer:
          "Ya. Peserta dapat mengakses materi sesuai waktu belajar masing-masing.",
      },
      {
        question: "Apakah ada batas waktu akses?",
        answer:
          "Informasi mengenai masa akses mengikuti ketentuan program yang berlaku pada saat pembelian.",
      },
      {
        question: "Apakah materi dapat dipelajari berulang kali?",
        answer:
          "Ya. Peserta dapat mempelajari kembali materi yang telah tersedia selama masa akses masih aktif.",
      },
      {
        question: "Apakah saya akan mendapatkan update materi?",
        answer:
          "Update materi dapat diberikan sesuai kebijakan program yang berlaku.",
      },
      {
        question: "Apakah online course memberikan sertifikat?",
        answer:
          "Informasi mengenai sertifikat mengikuti ketentuan program yang berlaku pada saat pembelian.",
      },
      {
        question: "Bagaimana cara membeli online course?",
        answer:
          "Pembelian dapat dilakukan melalui halaman yang tersedia dan peserta akan menerima instruksi akses setelah pembayaran berhasil.",
      },
      {
        question: "Bagaimana jika saya mengalami kendala akses?",
        answer: `Peserta dapat menghubungi ${siteConfig.name} melalui WhatsApp di ${siteConfig.contact.phoneLocal} untuk mendapatkan bantuan.`,
      },
    ],
  },
  onlineMentoring: {
    key: "onlineMentoring",
    slug: "online-mentoring",
    path: "/services/online-mentoring",
    name: "Online Mentoring",
    fullName: "Online Mentoring Pelatihan AI Social Media Marketing (Google Meet)",
    serviceType: "AI Social Media Marketing Online Mentoring",
    description:
      "Program pendampingan live 8x sesi via Google Meet dengan kurikulum custom, instalasi workflow AI, SOP konten, dan optimasi funnel konten (bio & CTA) untuk bisnis & brand di seluruh Indonesia.",
    price: 4000000,
    priceFormatted: "Rp4.000.000",
    priceDisplayNumber: "4.000.000",
    priceUnit: "/ tim",
    sessions: "8x sesi live via Google Meet",
    courseMode: "online",
    ogImage: "/og/online-mentoring",
    youtubeDemoUrl: "https://youtu.be/2PrYPg_BIyY",
    badge: "REMOTE LIVE",
    ctaLabel: "Cek Jadwal Online Mentoring",
    whatsappMessage:
      "Halo RidleyLab, saya tertarik dengan program Online Mentoring via Google Meet (Rp4.000.000 / tim). Boleh konsultasi jadwal dan kurikulumnya?",
    features: [
      "Kurikulum custom sesuai bisnis",
      "8x sesi live Google Meet bersama tim",
      "SOP + AI system setup",
      "Optimasi profil, bio & funnel CTA",
      "Evaluasi eksekusi real & rekaman sesi",
    ],
    faqs: [
      {
        question: "Berapa biaya program Online Mentoring?",
        answer: `Program Online Mentoring ${siteConfig.name} tersedia dengan investasi Rp4.000.000 per tim untuk 8x sesi pendampingan live via Google Meet.`,
      },
      {
        question: "Apa bedanya Online Mentoring dan Offline Mentoring?",
        answer:
          "Bab materi, kurikulum custom, instalasi workflow AI, SOP konten, hingga optimasi profil dan funnel CTA konten sama persis. Bedanya hanya pada medium pelaksanaan: Online Mentoring dilakukan live interaktif melalui Google Meet tanpa biaya transport/akomodasi mentor ke luar kota.",
      },
      {
        question: "Apakah tim dari luar Yogyakarta bisa ikut Online Mentoring?",
        answer:
          "Ya, sangat cocok. Online Mentoring dirancang khusus untuk bisnis & brand (jasa, produk lokal, hingga B2B) di Jakarta, Bandung, Semarang, Surabaya, Malang, dan seluruh Indonesia.",
      },
      {
        question: "Apakah tim langsung praktek saat sesi Google Meet?",
        answer:
          "Ya. Setiap sesi bersifat hands-on dengan share screen, bedah akun & funnel bisnis Anda, setup prompt AI langsung, serta evaluasi eksekusi mingguan.",
      },
      {
        question: "Bagaimana cara mendaftar Online Mentoring?",
        answer: `Hubungi tim ${siteConfig.name} melalui WhatsApp di ${siteConfig.contact.phoneLocal} untuk sesi konsultasi awal dan penjadwalan 8 pertemuan Google Meet.`,
      },
    ],
  },
  offlineMentoring: {
    key: "offlineMentoring",
    slug: "offline-mentoring",
    path: "/services/offline-mentoring",
    name: "Offline Mentoring",
    fullName: "Offline Mentoring Pelatihan AI Social Media Marketing",
    serviceType: "AI Social Media Marketing Offline Mentoring",
    description:
      "Workshop tatap muka intensif. Latih tim Anda menggunakan AI untuk produksi konten dan akuisisi leads agar bisnis & brand Anda dapat scale up dengan cepat.",
    price: 4500000,
    priceFormatted: "Rp4.500.000",
    priceDisplayNumber: "4.500.000",
    priceUnit: "/ tim",
    sessions: "8x sesi tatap muka langsung",
    courseMode: "onsite",
    ogImage: "/images/og/og-offmen.png",
    youtubeDemoUrl: "https://youtu.be/KJNr8CpvZXo",
    badge: "DONE-WITH-YOU",
    ctaLabel: "Cek Ketersediaan Jadwal",
    whatsappMessage:
      "Halo RidleyLab, saya ingin konsultasi untuk program Offline Mentoring (Rp4.500.000 / tim). Apakah masih ada slot jadwal?",
    features: [
      "Kurikulum custom sesuai bisnis",
      "8x tatap muka, implementasi langsung",
      "SOP + AI system setup",
      "Optimasi profil, bio & funnel CTA",
      "Evaluasi eksekusi real",
    ],
    faqs: [
      {
        question: "Berapa harga offline mentoring?",
        answer: `Program Offline Mentoring ${siteConfig.name} tersedia mulai dari Rp4.500.000 per tim.`,
      },
      {
        question: "Apa yang akan dibahas dalam offline mentoring?",
        answer:
          "Materi mencakup strategi penggunaan AI untuk riset konten, pembuatan skrip, optimasi funnel konten, workflow tim, SOP operasional, dan strategi scale up bisnis & brand.",
      },
      {
        question: "Apakah mentoring dilakukan secara tatap muka?",
        answer:
          "Ya. Program dilakukan secara langsung agar proses diskusi, analisa, dan implementasi berjalan lebih efektif.",
      },
      {
        question: "Siapa yang cocok mengikuti program ini?",
        answer:
          "Program ini cocok untuk pemilik bisnis & brand, agency, personal brand, dan perusahaan yang ingin membangun sistem kerja yang lebih terstruktur.",
      },
      {
        question: "Apakah bisnis yang masih kecil bisa mengikuti mentoring?",
        answer:
          "Bisa. Sistem yang baik sebaiknya dibangun sejak awal agar bisnis lebih siap bertumbuh di masa depan.",
      },
      {
        question: "Apakah tim saya bisa ikut dalam sesi mentoring?",
        answer:
          "Ya. Tim dapat dilibatkan agar proses implementasi, transfer knowledge, dan penyusunan SOP berjalan lebih optimal.",
      },
      {
        question: "Apakah mentoring hanya membahas konten?",
        answer:
          "Tidak. Selain sistem konten, program juga membahas workflow bisnis, SOP operasional, pembagian tugas, produktivitas tim, dan implementasi AI.",
      },
      {
        question: "Apakah saya akan mendapatkan SOP bisnis?",
        answer:
          "Ya. Penyusunan SOP merupakan salah satu fokus utama agar aktivitas operasional dapat berjalan lebih konsisten.",
      },
      {
        question: "Apakah mentoring membahas penggunaan AI?",
        answer:
          "Ya. Program mencakup implementasi AI untuk membantu efisiensi produksi konten, dokumentasi, workflow, dan proses operasional lainnya.",
      },
      {
        question: "Berapa lama proses mentoring berlangsung?",
        answer:
          "Program mencakup 8x sesi tatap muka dengan durasi dan jadwal yang disesuaikan kebutuhan ruang lingkup implementasi bisnis Anda.",
      },
      {
        question: "Apakah ada evaluasi setelah implementasi?",
        answer:
          "Ya. Evaluasi dilakukan untuk membantu memastikan sistem yang dibangun dapat diterapkan dan berjalan dengan baik.",
      },
      {
        question: "Apakah mentoring tersedia untuk luar Yogyakarta?",
        answer: `Ya. Untuk luar Yogyakarta tersedia opsi Online Mentoring via Google Meet (Rp4.000.000/tim) maupun in-house offline mentoring. Hubungi ${siteConfig.name} untuk mendiskusikan kebutuhan dan lokasi pelaksanaan.`,
      },
      {
        question: "Bagaimana cara mendaftar offline mentoring?",
        answer: `Pendaftaran dapat dilakukan melalui WhatsApp ${siteConfig.name} di ${siteConfig.contact.phoneLocal} untuk konsultasi awal dan penjadwalan sesi.`,
      },
    ],
  },
};

export const priceRangeLabel = "Rp199.000 - Rp100.000.000+";

export interface WebsiteSeoMonthlyPlan {
  key: "fondasi" | "fondasiAi" | "pertumbuhan";
  name: string;
  price: number;
  priceFormatted: string;
  priceUnit: string;
  audience: string;
  highlighted: boolean;
  highlightNote?: string;
  whatsappMessage: string;
  features: string[];
}

export interface WebsiteSeoGbpAddon {
  name: string;
  price: number;
  priceLabel: string;
  priceNote: string;
  whatsappMessage: string;
  features: string[];
}

export interface WebsiteSeoServiceConfig {
  slug: "website-seo";
  path: "/services/website-seo";
  name: string;
  fullName: string;
  serviceType: string;
  tagline: string;
  description: string;
  ogImage: string;
  youtubeDemoUrl: string;
  setupPriceMin: number;
  setupPriceMax: number;
  setupPriceRange: string;
  setupPriceUnit: string;
  setupNote: string;
  setupDeliverables: string[];
  setupGbpRequirement: string;
  monthlyStartingLabel: string;
  monthlyPlans: WebsiteSeoMonthlyPlan[];
  gbpAddon: WebsiteSeoGbpAddon;
  goodToKnow: string[];
  notIncluded: string[];
  seoDisclaimer: string;
  whatsappMessage: string;
  faqs: ProgramFaq[];
}

export const websiteSeoService: WebsiteSeoServiceConfig = {
  slug: "website-seo",
  path: "/services/website-seo",
  name: "Website SEO, GEO & AI-CMS",
  fullName: "Website SEO, GEO & AI-CMS untuk Bisnis & Brand",
  serviceType: "Managed SEO Website & AI CMS",
  tagline:
    "Website yang dikelola, dioptimasi untuk Google Search & AI Search (GEO), dan terus bertumbuh bersama AI.",
  description:
    "Layanan pembuatan dan pengelolaan website profesional berfondasi Technical SEO, GEO / AI SEO (Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek, dan Perplexity), Schema.org, Local SEO dasar, serta CMS berbasis AI yang dipasang langsung di domain milik perusahaan Anda.",
  ogImage: "/og/website-seo",
  youtubeDemoUrl: "https://youtu.be/PheAAoyCoPg",
  setupPriceMin: 5000000,
  setupPriceMax: 10000000,
  setupPriceRange: "Rp5.000.000 – Rp10.000.000",
  setupPriceUnit: "sekali bayar",
  setupNote:
    "Angka final ditentukan setelah kita membahas kebutuhan, struktur halaman, dan alur kerja perusahaan Anda.",
  setupDeliverables: [
    "Instalasi penuh di domain milik perusahaan Anda dengan arsitektur modern yang cepat & mobile-first",
    "Riset struktur halaman layanan, metadata terpusat, sitemap XML, robots.txt, & /llms.txt",
    "Pemasangan Schema.org @graph valid (Organization, Service, ItemList, FAQPage, BreadcrumbList, BlogPosting)",
    "Optimasi GEO / AI SEO: struktur jawaban, kejelasan entitas brand, & /llms.txt agar mudah dipahami dan dikutip oleh Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek, dan Perplexity",
    "Instalasi AI-CMS (editor artikel, Live SERP Preview, SEO Health Checklist, manajemen media & taksonomi)",
    "Integrasi Google Search Console, Google Analytics / GTM, dan funnel konversi ke WhatsApp",
    "Setup Local SEO dasar: pengaturan Google Business Profile, konsistensi data bisnis (NAP), schema LocalBusiness di website, tautan ber-UTM, serta embed peta & tombol kontak",
  ],
  setupGbpRequirement:
    "Akses manajer dan proses verifikasi Google Business Profile (kartu pos, video, atau telepon) dilakukan oleh pemilik bisnis agar kepemilikan profil tetap sepenuhnya berada di tangan Anda.",
  monthlyStartingLabel: "Mulai dari Rp1.000.000 / bulan",
  monthlyPlans: [
    {
      key: "fondasi",
      name: "Paket Fondasi",
      price: 1000000,
      priceFormatted: "Rp1.000.000",
      priceUnit: "/ bulan",
      audience: "Cocok untuk website yang ingin sehat, aman, dan terawat.",
      highlighted: false,
      whatsappMessage:
        "Halo RidleyLab, saya tertarik dengan Website SEO, GEO & AI-CMS (Setup Awal + Paket Fondasi Rp1.000.000/bulan). Boleh konsultasi kebutuhannya?",
      features: [
        "Hosting, SSL, dan backup rutin",
        "Update keamanan dan maintenance CMS",
        "Monitoring uptime, kecepatan, dan Google Search Console",
        "Laporan bulanan ringkas",
        "Dukungan WhatsApp/email di jam kerja, respons maks. 1×24 jam",
        "Akses CMS untuk tim klien (dipakai manual, tanpa fitur AI)",
      ],
    },
    {
      key: "fondasiAi",
      name: "Paket Fondasi + AI",
      price: 1750000,
      priceFormatted: "Rp1.750.000",
      priceUnit: "/ bulan",
      audience:
        "Cocok untuk tim yang rutin produksi konten dan ingin dipercepat AI.",
      highlighted: true,
      highlightNote: "Paling Populer",
      whatsappMessage:
        "Halo RidleyLab, saya tertarik dengan Website SEO, GEO & AI-CMS (Setup Awal + Paket Fondasi + AI Rp1.750.000/bulan). Boleh konsultasi alurnya?",
      features: [
        "Semua isi Paket Fondasi",
        "Akses fitur AI-CMS untuk membuat draf artikel, dengan pemakaian wajar (fair use)",
        "Opsi penyesuaian paket jika tim membutuhkan kapasitas AI lebih besar",
      ],
    },
    {
      key: "pertumbuhan",
      name: "Paket Pertumbuhan",
      price: 2500000,
      priceFormatted: "Rp2.500.000",
      priceUnit: "/ bulan",
      audience:
        "Cocok untuk bisnis yang ingin SEO berjalan aktif dengan pendampingan.",
      highlighted: false,
      whatsappMessage:
        "Halo RidleyLab, saya tertarik dengan Website SEO, GEO & AI-CMS (Setup Awal + Paket Pertumbuhan Rp2.500.000/bulan). Boleh jadwalkan pembahasan?",
      features: [
        "Semua isi Paket Fondasi + AI",
        "Kapasitas AI-CMS lebih besar, dengan pemakaian wajar (fair use)",
        "Riset keyword dan content plan bulanan",
        "Review dan optimasi 6 artikel buatan tim klien per bulan",
        "Optimasi on-page dan internal linking",
        "Konsultasi bulanan 1 sesi (60 menit)",
        "Laporan mendalam disertai rekomendasi",
        "Dukungan prioritas, respons maks. 4 jam kerja",
      ],
    },
  ],
  gbpAddon: {
    name: "Pengelolaan Google Business Profile Bulanan",
    price: 350000,
    priceLabel: "Mulai dari Rp350.000 / bulan per lokasi",
    priceNote: "Harga final menyesuaikan jumlah lokasi dan frekuensi posting.",
    whatsappMessage:
      "Halo RidleyLab, saya tertarik dengan add-on Pengelolaan Google Business Profile Bulanan. Boleh info detail untuk bisnis saya?",
    features: [
      "Posting GBP rutin (update bisnis, promo, dan foto kegiatan)",
      "Pengelolaan dan balasan ulasan pelanggan",
      "Pengelolaan foto, daftar produk/layanan, dan tanya jawab (Q&A)",
      "Laporan performa GBP (pencarian, klik website, panggilan, dan rute)",
      "Skema multi-lokasi (cabang) dihitung transparan per lokasi",
    ],
  },
  goodToKnow: [
    "Pemakaian fitur AI mengikuti ketentuan pemakaian wajar (fair use). Jika kapasitas bulanan tercapai, kami akan menghubungi Anda terlebih dahulu untuk menyesuaikan paket atau menambah kapasitas.",
    "Pembuatan gambar AI, riset tambahan, dan revisi dalam jumlah besar dapat memakai kapasitas lebih banyak.",
    "Biaya setup awal (instalasi di domain milik Anda, struktur SEO awal, dan migrasi bila ada) ditagihkan terpisah satu kali di awal.",
    "Verifikasi dan hak akses manajer Google Business Profile bergantung pada pemilik bisnis.",
  ],
  notIncluded: [
    "Penulisan artikel penuh oleh tim kami (tersedia sebagai layanan tambahan)",
    "Backlink / link building eksternal dan pengelolaan iklan berbayar",
    "Desain ulang website atau pembuatan halaman baru dalam jumlah besar",
    "Jaminan peringkat, posisi tertentu, atau jumlah trafik spesifik di mesin pencari",
  ],
  seoDisclaimer:
    "Kami mengerjakan proses SEO yang terukur dan transparan. Hasil di mesin pencari dipengaruhi banyak faktor di luar kendali kami, sehingga kami tidak menjanjikan peringkat atau angka trafik tertentu.",
  whatsappMessage:
    "Halo RidleyLab, saya tertarik dengan layanan Website SEO, GEO & AI-CMS. Boleh jadwalkan diskusi kebutuhan atau audit awal untuk website bisnis saya?",
  faqs: [
    {
      question: "Apakah domain dan aset website tetap milik perusahaan saya?",
      answer:
        "Ya. Website diinstal langsung di domain resmi perusahaan Anda sehingga identitas brand, aset digital, dan kredibilitas domain tetap sepenuhnya menjadi milik bisnis Anda.",
    },
    {
      question:
        "Berapa biaya awal dan biaya langganan untuk Website SEO, GEO & AI-CMS?",
      answer:
        "Setup awal berkisar Rp5.000.000 – Rp10.000.000 (sekali bayar untuk instalasi di domain milik Anda, struktur halaman SEO, AI-CMS, dan setup Local SEO dasar), dilanjutkan langganan maintenance mulai dari Rp1.000.000 – Rp2.500.000 / bulan sesuai paket. Angka final ditentukan setelah membahas kebutuhan dan alur kerja perusahaan Anda.",
    },
    {
      question: "Kenapa modelnya menggunakan langganan bulanan?",
      answer:
        "Agar website bisnis Anda tidak terbengkalai setelah selesai dibuat. Paket bulanan memastikan hosting, SSL, backup, keamanan CMS, monitoring Google Search Console, serta akses/kapasitas AI-CMS maupun pendampingan SEO terus terjaga.",
    },
    {
      question:
        "Apa beda setup Google Business Profile di awal dengan add-on pengelolaan bulanan?",
      answer:
        "Di Setup Awal sudah termasuk setup Local SEO dasar: pengecekan/klaim GBP, perapian data inti & konsistensi NAP (nama, alamat, telepon), schema LocalBusiness, tautan ber-UTM, serta embed peta dan tombol kontak. Sementara add-on GBP bulanan (mulai dari Rp350.000 / bulan per lokasi) mencakup operasional rutin seperti posting berkala, balasan ulasan, pengelolaan foto/Q&A, dan laporan performa.",
    },
    {
      question:
        "Bagaimana aturan pemakaian wajar (fair use) pada fitur AI-CMS?",
      answer:
        "Paket Fondasi + AI dan Pertumbuhan menyediakan akses AI-CMS untuk membuat draf artikel dengan batas pemakaian wajar sesuai alokasi paket. Jika kapasitas bulanan tercapai atau tim Anda membutuhkan pembuatan gambar AI maupun riset/revisi besar, kami akan menghubungi Anda terlebih dahulu untuk penyesuaian paket atau penambahan kapasitas.",
    },
    {
      question:
        "Jika saya sudah punya website lama, apakah bisa dirombak tanpa merusak link Google?",
      answer:
        "Bisa. Pada tahap audit dan setup awal kami memetakan URL penting yang sudah terindeks di Google, menyiapkan redirect 301 bila ada perubahan struktur slug, dan merapikan metadata serta Schema.org agar transisi berlangsung aman.",
    },
    {
      question:
        "Apakah RidleyLab menjamin website langsung masuk halaman pertama Google?",
      answer:
        "Tidak. Kami mengerjakan proses SEO teknis dan non-teknis secara terukur dan transparan, namun hasil di mesin pencari dipengaruhi banyak faktor eksternal seperti persaingan pasar dan algoritma Google, sehingga kami tidak menjanjikan peringkat atau angka trafik tertentu.",
    },
    {
      question:
        "Apakah layanan ini sudah mencakup AI SEO / GEO agar dikutip oleh Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek, dan Perplexity?",
      answer:
        "Ya. Selain Technical SEO tradisional untuk Google Search, arsitektur website RidleyLab dilengkapi struktur entitas Schema.org @graph, kejelasan layanan, format jawaban terstruktur, dan file /llms.txt (Generative Engine Optimization / GEO) agar brand Anda lebih mudah dipahami dan dikutip oleh Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek, dan Perplexity.",
    },
    {
      question:
        "Apakah layanan ini bisa digabungkan dengan Offline atau Online Mentoring AI Social Media?",
      answer:
        "Sangat bisa. Banyak klien menggabungkan keduanya agar media sosial (TikTok & Instagram) membangun awareness dan Website SEO & GEO menangkap pencari aktif di Google maupun AI Search, lalu seluruh leads bermuara ke saluran WhatsApp bisnis Anda.",
    },
  ],
};

export const programComparisonRows: ProgramComparisonRow[] = [
  {
    aspect: "Investasi",
    onlineCourse: "Rp199.000",
    onlineMentoring: "Rp4.000.000 / tim",
    offlineMentoring: "Rp4.500.000 / tim",
  },
  {
    aspect: "Format Pelaksanaan",
    onlineCourse: "Video on-demand mandiri",
    onlineMentoring: "8x sesi live via Google Meet",
    offlineMentoring: "8x sesi tatap muka di lokasi",
  },
  {
    aspect: "Kurikulum & SOP",
    onlineCourse: "Kurikulum & SOP standar",
    onlineMentoring: "Custom disesuaikan bisnis Anda",
    offlineMentoring: "Custom disesuaikan bisnis Anda",
  },
  {
    aspect: "Audit Akun & Evaluasi Konten",
    onlineCourse: "Panduan audit mandiri di modul",
    onlineMentoring: "Audit akun & bedah performa langsung",
    offlineMentoring: "Audit akun & bedah performa langsung",
  },
  {
    aspect: "Jangkauan Lokasi",
    onlineCourse: "Seluruh Indonesia (24/7)",
    onlineMentoring: "Seluruh Indonesia (tanpa biaya transport)",
    offlineMentoring: "Yogyakarta & in-house luar kota",
  },
];

export interface CustomAppPricingScheme {
  key: "managed" | "custom";
  name: string;
  badge: string;
  audience: string;
  setupPriceMin: number;
  setupPriceMax: number;
  setupPriceRange: string;
  setupPriceLabel: string;
  setupNote: string;
  monthlyPriceMin: number;
  monthlyPriceMax: number;
  monthlyPriceRange: string;
  monthlyPriceLabel: string;
  monthlyNote: string;
  highlighted: boolean;
  readyModules?: string[];
  features: string[];
  whatsappMessage: string;
}

export interface CustomAppPhaseExample {
  phase: string;
  scope: string;
  estimate: string;
}

export interface CustomAppServiceConfig {
  slug: "custom-app";
  path: "/services/custom-app";
  name: string;
  fullName: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  tagline: string;
  description: string;
  ogImage: string;
  youtubeDemoUrl: string;
  youtubeDemoId: string;
  schemes: CustomAppPricingScheme[];
  phasedExamples: CustomAppPhaseExample[];
  goodToKnow: string[];
  whatsappMessage: string;
  faqs: ProgramFaq[];
}

export const customAppService: CustomAppServiceConfig = {
  slug: "custom-app",
  path: "/services/custom-app",
  name: "Custom Web & Mobile App",
  fullName: "Jasa Pembuatan Custom Web & Mobile App (Non-AI & Agentic AI)",
  metaTitle: "Custom Web & Mobile App (Non-AI & Agentic AI)",
  metaDescription:
    "Jasa pembuatan Custom Web & Mobile App (Non-AI & Agentic AI) sesuai SOP bisnis & brand. Skema Terima Beres siap pakai Rp12-15jt atau Full Custom bertahap.",
  serviceType: "Custom Web & Mobile Application Development",
  tagline:
    "Aplikasi web dan mobile custom sesuai SOP bisnis Anda, baik sistem operasional standar maupun berbasis Agentic AI.",
  description:
    "Layanan pengembangan Web App dan Mobile App (Android & iOS) yang dibangun khusus mengikuti alur kerja perusahaan Anda. Tersedia dalam pilihan aplikasi operasional standar Non-AI (dashboard operasional, ERP, inventory, manajemen proyek, booking, HRD, finance) maupun aplikasi berbasis Agentic AI (CRM WhatsApp Cloud API + AI Sales Agent, otomasi dokumen & penawaran, kalkulasi harga cerdas).",
  ogImage: "/og/custom-app",
  youtubeDemoUrl: "https://youtu.be/7aFSacnPGHs",
  youtubeDemoId: "7aFSacnPGHs",
  schemes: [
    {
      key: "managed",
      name: "Terima Beres",
      badge: "Siap Pakai",
      audience:
        "Cocok untuk perusahaan tanpa tim IT yang ingin langsung memakai modul siap pakai RidleyLab di domain sendiri (tinggal disesuaikan dengan bisnis Anda) tanpa memikirkan server.",
      setupPriceMin: 12000000,
      setupPriceMax: 15000000,
      setupPriceRange: "Rp12 - 15 juta",
      setupPriceLabel: "Setup awal (sekali bayar)",
      setupNote:
        "Instalasi & penyesuaian modul siap pakai di domain perusahaan Anda",
      monthlyPriceMin: 2000000,
      monthlyPriceMax: 3000000,
      monthlyPriceRange: "Rp2 - 3 juta / bulan",
      monthlyPriceLabel: "Maintenance bulanan",
      monthlyNote: "Termasuk server, domain, database & support teknis",
      highlighted: false,
      readyModules: ["Sales & CRM", "WA Cloud AI Agent", "HRD", "Finance"],
      features: [
        "Modul siap pakai: Sales & CRM, WA Cloud AI Agent, HRD, dan Finance",
        "Hosting, domain & server produksi disiapkan",
        "Uptime sistem & keamanan database dijaga",
        "Backup data rutin dan support teknis tanpa biaya tambahan",
      ],
      whatsappMessage:
        "Halo RidleyLab, saya tertarik dengan layanan Custom Web & Mobile App skema Terima Beres (modul siap pakai Sales & CRM, WA Cloud AI Agent, HRD, Finance). Boleh konsultasi alur penyesuaiannya?",
    },
    {
      key: "custom",
      name: "Full Custom Development",
      badge: "Bangun dari Nol",
      audience:
        "Cocok untuk perusahaan yang butuh membangun Web atau Mobile App dari nol maupun merombak fitur penuh agar 100% mengikuti SOP unik bisnis, baik Non-AI maupun Agentic AI.",
      setupPriceMin: 40000000,
      setupPriceMax: 100000000,
      setupPriceRange: "Rp40 - 100 juta+",
      setupPriceLabel: "Pengembangan sistem (dapat bertahap)",
      setupNote:
        "Tergantung jumlah modul, tingkat kustomisasi, dan dapat dipecah bertahap per fase",
      monthlyPriceMin: 2000000,
      monthlyPriceMax: 3000000,
      monthlyPriceRange: "Rp2 - 3 juta / bulan",
      monthlyPriceLabel: "Maintenance setelah garansi (opsional)",
      monthlyNote: "Opsional setelah masa garansi perbaikan bug selesai",
      highlighted: true,
      features: [
        "Kustomisasi arsitektur & fitur penuh sesuai SOP perusahaan",
        "Opsi pengerjaan bertahap (Tahap 1 hingga skala penuh / Mobile App)",
        "Garansi perbaikan bug gratis 1-3 bulan pertama",
        "Maintenance bulanan opsional dapat dilanjutkan setelah masa garansi",
      ],
      whatsappMessage:
        "Halo RidleyLab, saya ingin mendiskusikan pembuatan aplikasi Full Custom Development (Web / Mobile App) bertahap untuk perusahaan saya. Boleh jadwalkan diskusi SOP?",
    },
  ],
  phasedExamples: [
    {
      phase: "Tahap 1",
      scope:
        "Fondasi & Modul Inti (login multi-role, database utama, dashboard operasional & panel admin)",
      estimate: "Rp12 - 15 juta",
    },
    {
      phase: "Tahap 2",
      scope:
        "Alur Operasional & Kolaborasi (manajemen order/proyek, kontrol cabang/tim, akses mitra atau portal pelanggan)",
      estimate: "Rp15 - 25 juta",
    },
    {
      phase: "Tahap 3",
      scope:
        "Keuangan & Integrasi Pembayaran (payment gateway / Virtual Account, invoice otomatis, pencatatan saldo & laporan)",
      estimate: "Rp20 - 30 juta",
    },
    {
      phase: "Tahap 4",
      scope:
        "Ekspansi Modul & Otomasi AI (katalog/marketplace, booking, analitik lanjutan, atau AI Assistant & WhatsApp API)",
      estimate: "Rp15 - 20 juta",
    },
    {
      phase: "Tahap 5",
      scope:
        "Aplikasi Mobile Android & iOS (terhubung real-time dengan database sistem web utama)",
      estimate: "Rp25 - 35 juta",
    },
  ],
  goodToKnow: [
    "Harga di atas merupakan kisaran acuan. Angka final ditentukan setelah kita memetakan kebutuhan modul dan alur kerja (SOP) perusahaan Anda.",
    "Pengerjaan Full Custom tidak harus dibayar sekaligus di awal: fitur dapat dibagi per tahap agar sistem inti bisa langsung dipakai tim terlebih dahulu.",
    "Untuk aplikasi berbasis AI (seperti AI Sales Agent atau pemrosesan gambar AI), biaya penggunaan API AI pihak ketiga mengikuti pemakaian aktual akun bisnis Anda secara transparan.",
  ],
  whatsappMessage:
    "Halo RidleyLab, saya tertarik berkonsultasi untuk pembuatan Custom Web / Mobile App bagi perusahaan kami. Boleh bahas kebutuhan modul dan estimasi tahapannya?",
  faqs: [
    {
      question:
        "Apakah semua aplikasi yang dibuat RidleyLab harus memakai AI?",
      answer:
        "Tidak. Anda bebas memilih sesuai kebutuhan operasional. Banyak perusahaan memesan aplikasi bisnis standar Non-AI seperti dashboard manajemen proyek, portal cabang/klien, sistem booking klinik, inventory, HRD, dan finance yang fokus pada ketertiban data dan bebas biaya API AI. Jika tim Anda membutuhkan AI Sales/CS Agent di WhatsApp atau otomasi dokumen & kalkulasi cerdas, barulah modul Agentic AI kami pasang di titik yang relevan.",
    },
    {
      question:
        "Apa perbedaan skema Terima Beres dan Full Custom Development?",
      answer:
        "Terima Beres (Setup Rp12-15 juta + Maintenance Rp2-3 juta/bulan) adalah sistem semi-SaaS siap pakai di domain perusahaan Anda: tersedia modul Sales & CRM, WA Cloud AI Agent, HRD, dan Finance yang tinggal disesuaikan branding serta data bisnis tanpa repot urus server. Sementara Full Custom Development (Rp40-100 juta+ bertahap) dirancang bila Anda ingin membangun aplikasi dari nol sesuai SOP unik (misalnya manajemen proyek, modul industri khusus seperti Materials/Inventory manufaktur, sistem booking, atau aplikasi Mobile Android & iOS).",
    },
    {
      question:
        "Bisakah proyek aplikasi besar dicicil pengerjaannya secara bertahap?",
      answer:
        "Bisa. Pada skema Full Custom Development, Anda dapat memulai dari Tahap 1 (modul inti operasional dan panel admin di kisaran Rp12-15 juta) agar tim bisa langsung memakainya, lalu menambah modul lanjutan seperti operasional cabang, integrasi pembayaran, otomasi AI, hingga aplikasi Mobile Android & iOS di tahap berikutnya.",
    },
    {
      question:
        "Apakah aplikasi seperti CITILEXASIA Workspace bisa disesuaikan untuk industri lain?",
      answer:
        "Sangat bisa. Arsitektur modul Sales, CRM, inbox WhatsApp Cloud API, kualifikasi leads, kalkulator harga, hingga cetak SPH/Invoice PDF di CITILEXASIA Workspace dapat diadaptasi untuk industri kontraktor, properti, klinik, distribusi B2B, percetakan, maupun jasa korporat lainnya.",
    },
    {
      question:
        "Apakah RidleyLab juga mengerjakan aplikasi mobile Android & iOS?",
      answer:
        "Ya. Selain Web App berbasis browser yang responsif, kami mengembangkan aplikasi mobile Android dan iOS yang tersambung langsung dengan database sistem web utama Anda.",
    },
    {
      question: "Apakah saya harus menyediakan dokumen teknis yang rumit?",
      answer:
        "Tidak perlu. Cukup ceritakan alur kerja tim Anda saat ini (atau tunjukkan referensi tampilan/spreadsheet yang sedang dipakai), tim kami akan membantu menyusun peta fitur, alur hak akses role, dan rincian tahap pengerjaannya.",
    },
    {
      question: "Bagaimana sistem maintenance setelah aplikasi selesai dibuat?",
      answer:
        "Untuk proyek Full Custom Development tersedia garansi perbaikan bug gratis 1-3 bulan pertama. Setelah itu, Anda bebas memilih melanjutkan Maintenance bulanan (Rp2-3 juta/bulan) yang mencakup server, database, backup rutin, monitoring uptime, dan support teknis.",
    },
  ],
};
