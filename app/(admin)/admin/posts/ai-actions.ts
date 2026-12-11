"use server";

import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { requireAdminSession } from "@/lib/auth/require-admin";
import type { PostFaqItem } from "@/lib/posts";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const seoInputSchema = z.object({
  content: z.string().trim().min(50, "Konten minimal 50 karakter untuk generate SEO."),
  focusKeyword: z.string().trim().max(100).optional(),
});

const rewriteInputSchema = z.object({
  selectedText: z.string().trim().min(3, "Pilih teks terlebih dahulu."),
  instruction: z.string().trim().min(3, "Instruksi minimal 3 karakter.").max(500),
});

const articleCtaTargets = [
  "auto",
  "onlineMentoring",
  "offlineMentoring",
  "onlineCourse",
  "websiteSeo",
  "customApp",
] as const;

export type ArticleCtaTarget = (typeof articleCtaTargets)[number];

const articleBriefSchema = z.object({
  topic: z.string().trim().min(5, "Topik artikel minimal 5 karakter.").max(300),
  focusKeyword: z.string().trim().max(120).optional(),
  audience: z.string().trim().max(200).optional(),
  tone: z.string().trim().max(100).optional(),
  ctaTarget: z.enum(articleCtaTargets).optional(),
});

export type ArticleBriefInput = z.infer<typeof articleBriefSchema>;

function getCtaInstruction(ctaTarget: ArticleCtaTarget): string {
  switch (ctaTarget) {
    case "websiteSeo":
      return `7. Tutup "content" dengan ajakan bertindak (CTA) relevan dan sertakan persis 1 tombol CTA HTML semantik berikut:
   <p><a data-type="cta-button" class="article-cta-btn" href="/services/website-seo" target="_blank" rel="noopener noreferrer">Pelajari Website SEO, GEO &amp; AI CMS</a></p>`;
    case "customApp":
      return `7. Tutup "content" dengan ajakan bertindak (CTA) relevan dan sertakan persis 1 tombol CTA HTML semantik berikut:
   <p><a data-type="cta-button" class="article-cta-btn" href="/services/custom-app" target="_blank" rel="noopener noreferrer">Konsultasi Custom Web &amp; Mobile App</a></p>`;
    case "onlineMentoring":
      return `7. Tutup "content" dengan ajakan bertindak (CTA) relevan dan sertakan persis 1 tombol CTA HTML semantik berikut:
   <p><a data-type="cta-button" class="article-cta-btn" href="/services/online-mentoring" target="_blank" rel="noopener noreferrer">Konsultasi Online Mentoring RidleyLab</a></p>`;
    case "offlineMentoring":
      return `7. Tutup "content" dengan ajakan bertindak (CTA) relevan dan sertakan persis 1 tombol CTA HTML semantik berikut:
   <p><a data-type="cta-button" class="article-cta-btn" href="/services/offline-mentoring" target="_blank" rel="noopener noreferrer">Cek Jadwal Offline Mentoring RidleyLab</a></p>`;
    case "onlineCourse":
      return `7. Tutup "content" dengan ajakan bertindak (CTA) relevan dan sertakan persis 1 tombol CTA HTML semantik berikut:
   <p><a data-type="cta-button" class="article-cta-btn" href="/services/online-course" target="_blank" rel="noopener noreferrer">Pelajari Online Course RidleyLab</a></p>`;
    case "auto":
    default:
      return `7. Tutup "content" dengan ajakan bertindak (CTA) relevan dan sertakan persis 1 tombol CTA HTML semantik yang paling cocok dengan topik artikel:
   - Jika topik membahas Custom Web App, Mobile App (Android/iOS), ERP internal, manajemen proyek, CRM WhatsApp Cloud API, atau Agentic AI, gunakan:
     <p><a data-type="cta-button" class="article-cta-btn" href="/services/custom-app" target="_blank" rel="noopener noreferrer">Konsultasi Custom Web &amp; Mobile App</a></p>
   - Jika topik membahas SEO website, GEO / AI SEO (Google AI Overviews, ChatGPT, Claude, Gemini, DeepSeek, dan Perplexity), Schema.org, Google Business Profile (GBP), PageSpeed, atau AI-CMS, gunakan:
     <p><a data-type="cta-button" class="article-cta-btn" href="/services/website-seo" target="_blank" rel="noopener noreferrer">Pelajari Website SEO, GEO &amp; AI CMS</a></p>
   - Jika topik membahas social media, TikTok/Instagram, sistem konten tim, SOP produksi konten, atau AI marketing umum, gunakan:
     <p><a data-type="cta-button" class="article-cta-btn" href="/services/online-mentoring" target="_blank" rel="noopener noreferrer">Konsultasi Online Mentoring RidleyLab</a></p>`;
  }
}

export async function generateSEO(content: string, focusKeyword?: string) {
  try {
    await requireAdminSession();

    const parsed = seoInputSchema.safeParse({ content, focusKeyword });
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Input tidak valid.",
      };
    }

    if (!process.env.GOOGLE_API_KEY) {
      return {
        success: false,
        error: "GOOGLE_API_KEY belum dikonfigurasi pada environment variables.",
      };
    }

    const plainText = parsed.data.content
      .replace(/<[^>]*>?/gm, " ")
      .replace(/\s+/g, " ")
      .trim()
      .substring(0, 6000);

    const keywordInstruction = parsed.data.focusKeyword
      ? `Sertakan focus keyword "${parsed.data.focusKeyword}" secara natural di awal judul maupun meta description.`
      : "";

    const prompt = `Anda adalah spesialis SEO bahasa Indonesia untuk RidleyLab (AI & Digital Systems Lab untuk bisnis & brand di Indonesia: pelatihan AI Social Media Marketing, Website SEO & GEO AI-CMS, serta Custom Web & Mobile App).
Berdasarkan konten artikel berikut, buat:
1. "title": Judul artikel SEO-friendly maksimal 60 karakter.
2. "description": Meta description persuasif antara 120 hingga 155 karakter.
${keywordInstruction}

Kembalikan HANYA objek JSON murni dengan format:
{
  "title": "...",
  "description": "..."
}

KONTEN ARTIKEL:
${plainText}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Respons AI kosong.");
    }

    const data = JSON.parse(text) as { title?: string; description?: string };
    return {
      success: true,
      data: {
        title: (data.title || "").trim(),
        description: (data.description || "").trim(),
      },
    };
  } catch (error: unknown) {
    console.error("AI SEO Error:", error);
    const message =
      error instanceof Error ? error.message : "Gagal menghasilkan metadata SEO.";
    return { success: false, error: message };
  }
}

export async function editWithAI(selectedText: string, instruction: string) {
  try {
    await requireAdminSession();

    const parsed = rewriteInputSchema.safeParse({ selectedText, instruction });
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Input tidak valid.",
      };
    }

    if (!process.env.GOOGLE_API_KEY) {
      return {
        success: false,
        error: "GOOGLE_API_KEY belum dikonfigurasi pada environment variables.",
      };
    }

    const prompt = `Anda adalah editor konten profesional bahasa Indonesia untuk blog AI marketing & SEO bisnis dan brand.
Ubah teks asli di bawah ini sesuai instruksi berikut:

INSTRUKSI:
${parsed.data.instruction}

TEKS ASLI:
${parsed.data.selectedText}

Ketentuan keluaran:
- Gunakan bahasa Indonesia yang natural dan manusiawi: HINDARI tanda pisah em dash (—) serta kata "sekadar" / "bukan sekadar X, melainkan Y".
- Kembalikan HANYA teks/HTML hasil revisi yang siap dimasukkan ke editor Tiptap (gunakan <p>, <ul>, <li>, <strong> jika membuat daftar poin; jika hanya satu paragraf cukup teks langsung).
- Jangan bungkus dalam backticks markdown atau kata pengantar tambahan.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text;
    if (!text) {
      throw new Error("Respons AI kosong.");
    }

    return { success: true, text: text.trim() };
  } catch (error: unknown) {
    console.error("AI Rewrite Error:", error);
    const message =
      error instanceof Error ? error.message : "Gagal memproses teks dengan AI.";
    return { success: false, error: message };
  }
}

export async function generateFullArticle(input: string | ArticleBriefInput) {
  try {
    await requireAdminSession();

    const rawBrief = typeof input === "string" ? { topic: input } : input;
    const parsed = articleBriefSchema.safeParse(rawBrief);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Brief topik tidak valid.",
      };
    }

    if (!process.env.GOOGLE_API_KEY) {
      return {
        success: false,
        error: "GOOGLE_API_KEY belum dikonfigurasi pada environment variables.",
      };
    }

    const {
      topic,
      focusKeyword = "",
      audience = "Pemilik bisnis & brand (jasa, produk lokal, hingga B2B) dan tim marketing di Indonesia",
      tone = "Praktis, terstruktur, dan mudah dipraktekkan",
      ctaTarget = "auto",
    } = parsed.data;

    const ctaInstruction = getCtaInstruction(ctaTarget);

    const prompt = `Anda adalah senior content strategist & SEO specialist berbahasa Indonesia untuk RidleyLab (AI & Digital Systems Lab untuk bisnis & brand di Indonesia: pelatihan AI Social Media Marketing, Website SEO & GEO AI-CMS, serta Custom Web & Mobile App).

Susun artikel blog SEO yang mendalam dan komprehensif dari brief berikut:
- Topik Utama: "${topic}"
- Focus Keyword: "${focusKeyword || topic}"
- Target Audiens: ${audience}
- Gaya Bahasa: ${tone}

Ketentuan Kualitas & Struktur (WAJIB DIPATUHI):
1. Panjang artikel antara 1.200 hingga 1.600 kata. Tulis substansial, konkret, tidak normatif/klise.
2. Paragraf pembuka langsung menjawab kebutuhan audiens dan menyebut focus keyword secara natural.
3. Gunakan struktur heading HTML rapi: 4 sampai 5 heading <h2> serta beberapa <h3> pendukung di dalamnya. Jangan pakai tag <h1>.
4. Sertakan contoh nyata penerapan untuk bisnis & brand di Indonesia (sesuai topik: misalnya alur riset ide & prompt AI di dalam <blockquote>, SOP tim konten, funnel DM/WA, checklist audit SEO & GEO AI Search, atau arsitektur ERP/CRM, WhatsApp Cloud API, dan Custom Web & Mobile App).
5. Gunakan daftar poin (<ul><li> atau <ol><li>) dan penebalan (<strong>) agar artikel nyaman dipindai pembaca.
6. JANGAN masukkan bagian FAQ ke dalam "content" HTML. Sebagai gantinya, susun tepat 3 tanya-jawab ringkas dan praktis di field JSON "faqs" (yang otomatis dirender sebagai Accordion FAQ + Schema FAQPage).
${ctaInstruction}
8. Gunakan bahasa Indonesia yang natural dan manusiawi: HINDARI tanda pisah em dash (—) dan kata klise "sekadar" atau pola "bukan sekadar X, melainkan Y". Gunakan tanda koma, titik, atau kalimat lugas.
9. Kembalikan HTML bersih (<p>, <h2>, <h3>, <ul>, <ol>, <li>, <strong>, <blockquote>, <a>) TANPA markdown dan TANPA backticks.

Format respons HARUS berupa JSON murni persis dengan key berikut:
{
  "title": "Judul Artikel SEO menarik (maks 60 karakter, mengandung keyword)",
  "description": "Meta description memancing klik (120-155 karakter)",
  "suggestedSlug": "slug-url-ringkas-huruf-kecil-dan-strip",
  "content": "<p>...</p><h2>...</h2>...",
  "faqs": [
    {
      "question": "Pertanyaan relevan terkait topik artikel?",
      "answer": "Jawaban ringkas dan aplikatif tanpa tag HTML."
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Respons AI kosong.");
    }

    const data = JSON.parse(text) as {
      title?: string;
      description?: string;
      suggestedSlug?: string;
      content?: string;
      faqs?: Array<{ question?: string; answer?: string }>;
    };

    const faqs: PostFaqItem[] = Array.isArray(data.faqs)
      ? data.faqs
          .map((item) => ({
            question: typeof item?.question === "string" ? item.question.trim() : "",
            answer: typeof item?.answer === "string" ? item.answer.trim() : "",
          }))
          .filter((item) => item.question.length > 0 && item.answer.length > 0)
          .slice(0, 8)
      : [];

    return {
      success: true,
      data: {
        title: (data.title || topic).trim(),
        description: (data.description || "").trim(),
        suggestedSlug: (data.suggestedSlug || "")
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-"),
        content: (data.content || "").trim(),
        faqs,
      },
    };
  } catch (error: unknown) {
    console.error("AI Article Gen Error:", error);
    const message =
      error instanceof Error ? error.message : "Gagal menghasilkan artikel dengan AI.";
    return { success: false, error: message };
  }
}
