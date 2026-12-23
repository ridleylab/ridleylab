import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const revalidate = 86400;

const VALID_SLUGS = [
  "home",
  "custom-app",
  "website-seo",
  "online-mentoring",
  "online-course",
  "services",
  "portfolio",
  "about",
  "blog",
] as const;

type OgSlug = (typeof VALID_SLUGS)[number];

export function generateStaticParams() {
  return VALID_SLUGS.map((slug) => ({ slug }));
}

function isOgSlug(value: string): value is OgSlug {
  return (VALID_SLUGS as readonly string[]).includes(value);
}

interface OgSpec {
  pill: string;
  footerLeft: string;
  footerRight: string;
}

const OG_META: Record<OgSlug, OgSpec> = {
  home: {
    pill: "AI & DIGITAL SYSTEMS LAB",
    footerLeft: "AI & Digital Systems Lab untuk Bisnis & Brand",
    footerRight: "ridleylab.com",
  },
  "custom-app": {
    pill: "CUSTOM SYSTEMS LAB",
    footerLeft: "Yogyakarta & Seluruh Indonesia",
    footerRight: "ridleylab.com/services/custom-app",
  },
  "website-seo": {
    pill: "WEBSITE SEO · GEO · AI-CMS",
    footerLeft: "Google Search & AI Search Ready",
    footerRight: "ridleylab.com/services/website-seo",
  },
  "online-mentoring": {
    pill: "IN-HOUSE REMOTE · GOOGLE MEET",
    footerLeft: "Visual & Video AI · SOP Tim · Pengantar Meta & TikTok Ads",
    footerRight: "ridleylab.com/services/online-mentoring",
  },
  "online-course": {
    pill: "KELAS MANDIRI DASAR · RP199.000",
    footerLeft: "Belajar Mandiri 24/7 · Perorangan & Pemula",
    footerRight: "ridleylab.com/services/online-course",
  },
  services: {
    pill: "3 LAYANAN UTAMA",
    footerLeft: "Yogyakarta & Seluruh Indonesia",
    footerRight: "ridleylab.com/services",
  },
  portfolio: {
    pill: "PORTFOLIO KLIEN",
    footerLeft: "Bukti Nyata Sistem Berjalan",
    footerRight: "ridleylab.com/portfolio",
  },
  about: {
    pill: "TENTANG RIDLEYLAB",
    footerLeft: "Yogyakarta & Seluruh Indonesia",
    footerRight: "ridleylab.com/about",
  },
  blog: {
    pill: "BLOG & PANDUAN",
    footerLeft: "Panduan Praktis untuk Bisnis & Brand",
    footerRight: "ridleylab.com/blog",
  },
};

function renderHomeBody() {
  const services = [
    {
      title: "In-House Training & Pelatihan AI Sosmed",
      subtitle: "Online Course Dasar · Online & Offline Mentoring Tim 8x Sesi",
    },
    {
      title: "Pembuatan Website SEO, GEO & AI-CMS",
      subtitle: "Domain Sendiri · Google SEO & AI Search · Maintenance Bulanan",
    },
    {
      title: "Custom Web & Mobile App",
      subtitle: "Non-AI & Agentic AI · Terima Beres & Full Custom Bertahap",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "1040px" }}>
      {services.map((item, idx) => (
        <div
          key={item.title}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {idx > 0 && (
            <div
              style={{
                display: "flex",
                width: "100%",
                height: "1px",
                backgroundColor: "rgba(255,255,255,0.12)",
              }}
            />
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div
              style={{
                display: "flex",
                fontSize: "32px",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              {item.title}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "19px",
                color: "#a1a1aa",
                lineHeight: 1.35,
              }}
            >
              {item.subtitle}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function renderCustomAppBody() {
  const schemes = [
    {
      badge: "SIAP PAKAI",
      title: "Terima Beres (Managed)",
      price: "Setup Rp12 - 15jt · Maint. Rp2 - 3jt/bln",
      desc: "Modul siap cloning & kustomisasi: Sales, CRM Kanban, WA Cloud AI Agent, HRD, dan Finance.",
    },
    {
      badge: "BANGUN DARI NOL",
      title: "Full Custom Development",
      price: "Rp40 - 100jt+ (Bisa Bertahap)",
      desc: "Web App & Mobile App (Android & iOS) arsitektur penuh sesuai SOP Non-AI maupun Agentic AI.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "48px",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          Custom Web &amp; Mobile App
        </div>
        <div style={{ display: "flex", fontSize: "21px", color: "#a1a1aa" }}>
          Aplikasi Non-AI &amp; Agentic AI sesuai SOP Bisnis &amp; Brand
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "row", gap: "18px", width: "100%" }}>
        {schemes.map((scheme) => (
          <div
            key={scheme.title}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              padding: "20px 22px",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.14)",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <span style={{ fontSize: "22px", fontWeight: 700, color: "#ffffff" }}>
                {scheme.title}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  color: "#d4d4d8",
                  border: "1px solid rgba(255,255,255,0.22)",
                  borderRadius: "9999px",
                  padding: "4px 10px",
                  letterSpacing: "0.06em",
                }}
              >
                {scheme.badge}
              </span>
            </div>
            <div style={{ display: "flex", fontSize: "17px", fontWeight: 600, color: "#e4e4e7" }}>
              {scheme.price}
            </div>
            <div style={{ display: "flex", fontSize: "15px", color: "#a1a1aa", lineHeight: 1.35 }}>
              {scheme.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderWebsiteSeoBody() {
  const pillars = [
    {
      tag: "JSON-LD + GEO",
      title: "Technical SEO & GEO (AI Search)",
      desc: "Schema.org @graph, /llms.txt, Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek & Perplexity.",
    },
    {
      tag: "FAIR USE",
      title: "AI-Native CMS & Live SERP",
      desc: "Draft artikel SEO, SEO Health Checklist, FAQ builder, dan manajemen media mandiri.",
    },
    {
      tag: "NAP + UTM",
      title: "Local SEO (GBP) & Funnel WA",
      desc: "Konsistensi Google Business Profile, LocalBusiness schema, dan CTA WhatsApp kontekstual.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "44px",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          Pembuatan Website SEO, GEO &amp; AI-CMS
        </div>
        <div style={{ display: "flex", fontSize: "20px", color: "#a1a1aa" }}>
          Setup Rp5 - 10jt · Maintenance Mulai Rp1jt/bln · 100% Domain Milik Anda
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "row", gap: "16px", width: "100%" }}>
        {pillars.map((item) => (
          <div
            key={item.title}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "18px 20px",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.14)",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "12px",
                color: "#d4d4d8",
                letterSpacing: "0.08em",
              }}
            >
              {item.tag}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "20px",
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.2,
              }}
            >
              {item.title}
            </div>
            <div style={{ display: "flex", fontSize: "14px", color: "#a1a1aa", lineHeight: 1.4 }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderOnlineMentoringBody() {
  const stages = [
    { step: "TAHAP 1", title: "Riset Angle & Hook AI" },
    { step: "TAHAP 2", title: "SOP Produksi Tim" },
    { step: "TAHAP 3", title: "Funnel Bio & CTA Leads" },
  ];

  const participants = [
    "Mentor RidleyLab",
    "Owner Bisnis",
    "Tim Konten",
    "Editor / Kreator",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: "34px",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            color: "#ffffff",
          }}
        >
          Online Mentoring AI untuk Tim Bisnis
        </div>
        <div
          style={{
            display: "flex",
            padding: "6px 14px",
            borderRadius: "9999px",
            border: "1px solid rgba(255,255,255,0.22)",
            backgroundColor: "rgba(255,255,255,0.06)",
            fontSize: "15px",
            fontWeight: 600,
            color: "#f4f4f5",
          }}
        >
          8x Sesi Live · Rp4.000.000 / tim
        </div>
      </div>

      {/* Hero Right Panel Card */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          padding: "18px 22px",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.14)",
          backgroundColor: "rgba(255,255,255,0.03)",
        }}
      >
        {/* Meet Status Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#34d399",
                display: "flex",
              }}
            />
            <span style={{ fontSize: "16px", fontWeight: 600, color: "#ffffff" }}>
              Google Meet · Sesi 3 / 8
            </span>
          </div>
          <span style={{ fontSize: "14px", color: "#a1a1aa" }}>
            Privat Tim Bisnis &amp; Brand
          </span>
        </div>

        {/* Screen Share Inner Box */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            padding: "16px 18px",
            borderRadius: "14px",
            border: "1px solid rgba(255,255,255,0.12)",
            backgroundColor: "#09090b",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontSize: "15px", fontWeight: 600, color: "#f4f4f5" }}>
              Screen Share · Visual/Video AI, SOP &amp; Ads
            </span>
            <span style={{ fontSize: "14px", color: "#a1a1aa" }}>Direct Feedback</span>
          </div>

          <div style={{ display: "flex", flexDirection: "row", gap: "12px" }}>
            {stages.map((st) => (
              <div
                key={st.step}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  padding: "14px 16px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  backgroundColor: "rgba(255,255,255,0.03)",
                }}
              >
                <span style={{ fontSize: "12px", color: "#71717a", letterSpacing: "0.06em" }}>
                  {st.step}
                </span>
                <span style={{ fontSize: "16px", fontWeight: 600, color: "#ffffff", lineHeight: 1.25 }}>
                  {st.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Participant Chips */}
        <div style={{ display: "flex", flexDirection: "row", gap: "12px" }}>
          {participants.map((role) => (
            <div
              key={role}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "9px 12px",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.12)",
                backgroundColor: "rgba(255,255,255,0.02)",
                fontSize: "14px",
                fontWeight: 500,
                color: "#e4e4e7",
              }}
            >
              {role}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function renderOnlineCourseBody() {
  const modules = [
    { title: "01. Fondasi Funnel TikTok & Instagram Dasar", tag: "Video · 18m" },
    { title: "02. Riset Angle & Hook Kompetitor dengan AI", tag: "Video + Prompt" },
    { title: "03. Scripting Video Pendek 30-60 Detik", tag: "Template Dasar" },
    { title: "04. Checklist Profil & Alur Konten Mandiri", tag: "Checklist Dasar" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: "34px",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            color: "#ffffff",
          }}
        >
          Online Course AI Social Media Marketing
        </div>
        <div
          style={{
            display: "flex",
            padding: "6px 14px",
            borderRadius: "9999px",
            border: "1px solid rgba(255,255,255,0.22)",
            backgroundColor: "rgba(255,255,255,0.06)",
            fontSize: "15px",
            fontWeight: 600,
            color: "#f4f4f5",
          }}
        >
          10+ Modul · Akses Selamanya
        </div>
      </div>

      {/* Hero Right Curriculum Preview Card */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          padding: "16px 20px",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.14)",
          backgroundColor: "rgba(255,255,255,0.03)",
        }}
      >
        {modules.map((mod) => (
          <div
            key={mod.title}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "9px 14px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.1)",
              backgroundColor: "#09090b",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "6px",
                  backgroundColor: "#ffffff",
                  color: "#09090b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                  fontWeight: 700,
                }}
              >
                ▶
              </div>
              <span style={{ fontSize: "16px", fontWeight: 600, color: "#ffffff" }}>
                {mod.title}
              </span>
            </div>
            <span style={{ fontSize: "13px", color: "#a1a1aa" }}>{mod.tag}</span>
          </div>
        ))}

        {/* Prompt Snippet Box */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            padding: "11px 14px",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.12)",
            backgroundColor: "rgba(255,255,255,0.02)",
            marginTop: "2px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "12px",
              color: "#a1a1aa",
            }}
          >
            <span>Prompt Snippet · Riset Konten</span>
            <span style={{ color: "#e4e4e7" }}>Siap Copy</span>
          </div>
          <div style={{ display: "flex", fontSize: "13px", color: "#d4d4d8", lineHeight: 1.35 }}>
            &ldquo;Petakan 10 pain point calon klien [niche bisnis] dan susun 3 variasi hook video pendek yang mengarah ke konsultasi WhatsApp...&rdquo;
          </div>
        </div>
      </div>
    </div>
  );
}

function renderServicesBody() {
  const cards = [
    {
      num: "01",
      title: "In-House Training AI",
      desc: "Online Course Dasar Rp199rb · In-House Online & Offline Mentoring 8x sesi untuk tim.",
    },
    {
      num: "02",
      title: "Website SEO & GEO",
      desc: "Setup Rp5 - 10jt · Maint. Mulai Rp1jt/bln · Technical SEO, AI Search & AI-CMS.",
    },
    {
      num: "03",
      title: "Custom Web & Mobile App",
      desc: "Siap Pakai Rp12 - 15jt · Full Custom Bertahap · Non-AI & Agentic AI sesuai SOP.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "46px",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          Layanan AI &amp; Digital Systems
        </div>
        <div style={{ display: "flex", fontSize: "20px", color: "#a1a1aa" }}>
          Pilih titik mulai paling relevan untuk Bisnis &amp; Brand Anda
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "row", gap: "16px", width: "100%" }}>
        {cards.map((c) => (
          <div
            key={c.num}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "20px",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.14)",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <div style={{ display: "flex", fontSize: "13px", color: "#71717a", fontWeight: 600 }}>
              {c.num}
            </div>
            <div style={{ display: "flex", fontSize: "21px", fontWeight: 700, color: "#ffffff" }}>
              {c.title}
            </div>
            <div style={{ display: "flex", fontSize: "15px", color: "#a1a1aa", lineHeight: 1.4 }}>
              {c.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderPortfolioBody() {
  const proofs = [
    {
      tag: "CUSTOM WEB APP",
      title: "CITILEXASIA Workspace",
      desc: "5 Modul · 20 Layar · Sales, CRM Kanban, WA Cloud AI Agent, HRD & Finance.",
    },
    {
      tag: "WEBSITE SEO, GEO & AI-CMS",
      title: "Website Klien Live",
      desc: "architextrue.com, citilex.asia, dan garmento.id aktif berjalan di produksi.",
    },
    {
      tag: "PELATIHAN AI MARKETING",
      title: "6+ Bisnis & Brand",
      desc: "Sistem konten tim berjalan mandiri · hingga +283 leads organik / 50 hari.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "44px",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          Implementasi Nyata di Bisnis &amp; Brand
        </div>
        <div style={{ display: "flex", fontSize: "19px", color: "#a1a1aa" }}>
          Dokumentasi hasil kerja lintas Pelatihan AI, Website SEO &amp; GEO, dan Custom App
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "row", gap: "16px", width: "100%" }}>
        {proofs.map((item) => (
          <div
            key={item.tag}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "20px",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.14)",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <div style={{ display: "flex", fontSize: "12px", color: "#d4d4d8", letterSpacing: "0.06em" }}>
              {item.tag}
            </div>
            <div style={{ display: "flex", fontSize: "21px", fontWeight: 700, color: "#ffffff" }}>
              {item.title}
            </div>
            <div style={{ display: "flex", fontSize: "15px", color: "#a1a1aa", lineHeight: 1.4 }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderAboutBody() {
  const highlights = [
    {
      value: "3x Lipat",
      desc: "Peningkatan interaksi & chat masuk dalam 50 hari implementasi.",
    },
    {
      value: "283+ Leads",
      desc: "Pertambahan prospek organik dari sistem konten AI terstruktur.",
    },
    {
      value: "3 Layanan Terpadu",
      desc: "Pelatihan AI Marketing, Website SEO & GEO AI-CMS, dan Custom App.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "43px",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          AI &amp; Digital Systems Lab untuk Bisnis &amp; Brand
        </div>
        <div style={{ display: "flex", fontSize: "20px", color: "#a1a1aa" }}>
          Didirikan oleh Thofhan Zaka Anshori · Basecamp Sleman, Yogyakarta
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "row", gap: "16px", width: "100%" }}>
        {highlights.map((item) => (
          <div
            key={item.value}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "20px",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.14)",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <div style={{ display: "flex", fontSize: "26px", fontWeight: 700, color: "#ffffff" }}>
              {item.value}
            </div>
            <div style={{ display: "flex", fontSize: "15px", color: "#a1a1aa", lineHeight: 1.4 }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderBlogBody() {
  const topics = [
    "AI Social Media Marketing",
    "Technical SEO & GEO (AI Search)",
    "AI-CMS & Local SEO",
    "Custom Web & Mobile App",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "44px",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          Blog AI Marketing, Website SEO &amp; GEO, dan Sistem Digital
        </div>
        <div style={{ display: "flex", fontSize: "20px", color: "#a1a1aa", lineHeight: 1.4 }}>
          Wawasan praktis riset konten AI, Technical SEO &amp; GEO (AI Search), serta pengembangan Web &amp; Mobile App
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "12px" }}>
        {topics.map((topic) => (
          <div
            key={topic}
            style={{
              display: "flex",
              padding: "12px 20px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.16)",
              backgroundColor: "rgba(255,255,255,0.04)",
              fontSize: "17px",
              fontWeight: 600,
              color: "#f4f4f5",
            }}
          >
            {topic}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderSlugBody(slug: OgSlug) {
  switch (slug) {
    case "home":
      return renderHomeBody();
    case "custom-app":
      return renderCustomAppBody();
    case "website-seo":
      return renderWebsiteSeoBody();
    case "online-mentoring":
      return renderOnlineMentoringBody();
    case "online-course":
      return renderOnlineCourseBody();
    case "services":
      return renderServicesBody();
    case "portfolio":
      return renderPortfolioBody();
    case "about":
      return renderAboutBody();
    case "blog":
      return renderBlogBody();
  }
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!isOgSlug(slug)) {
    return new Response("Not Found", { status: 404 });
  }

  const meta = OG_META[slug];
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "brand", "ridleylab-logo-white.png")
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "42px 58px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle monochrome frame border */}
        <div
          style={{
            position: "absolute",
            inset: "20px",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "24px",
            display: "flex",
          }}
        />

        {/* Top header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="RidleyLab"
              width={185}
              height={62}
              style={{ objectFit: "contain" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.2)",
              fontSize: "14px",
              color: "#d4d4d8",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {meta.pill}
          </div>
        </div>

        {/* Dynamic body */}
        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          {renderSlugBody(slug)}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "16px",
            fontSize: "18px",
            color: "#a1a1aa",
            position: "relative",
          }}
        >
          <span>{meta.footerLeft}</span>
          <span style={{ color: "#ffffff", fontWeight: 600 }}>{meta.footerRight}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
