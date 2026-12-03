import "dotenv/config";
import { prisma } from "@/lib/db/prisma";
import { portfolioItems, websitePortfolioItems } from "@/config/portfolio";

export async function seedPortfolios() {
  await prisma.portfolio.updateMany({
    where: {
      slug: "brand-skincare-lokal",
      category: "Brand Lokal & Klinik",
    },
    data: {
      category: "Skincare & Kosmetik",
    },
  });

  await prisma.portfolio.updateMany({
    where: {
      slug: "bisnis-jasa-interior",
      details: {
        contains: "sekadar",
      },
    },
    data: {
      details:
        "Perbaikan sudut pandang konten edukasi desain interior agar tidak hanya menampilkan foto, tapi memancing calon klien bertanya estimasi biaya dan jadwal survei via WhatsApp.",
    },
  });

  for (const [index, item] of portfolioItems.entries()) {
    await prisma.portfolio.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        id: item.id,
        slug: item.slug,
        type: "mentoring",
        name: item.name,
        category: item.category,
        businessType: item.businessType,
        location: item.location,
        program: item.program,
        period: item.period,
        image: item.image,
        imageAlt: item.imageAlt,
        resultMetric: item.resultMetric,
        details: item.mentoringDetails,
        highlights: item.highlights,
        sortOrder: index,
        published: true,
      },
    });
  }

  for (const [index, site] of websitePortfolioItems.entries()) {
    await prisma.portfolio.upsert({
      where: { slug: site.slug },
      update: {},
      create: {
        id: site.id,
        slug: site.slug,
        type: "website",
        name: site.name,
        category: site.industry,
        businessType: site.industry,
        location: site.location,
        program: "Website SEO & AI CMS",
        period: "Live Production",
        image: site.screenshot || "",
        imageAlt: `Website ${site.name} (${site.domain})`,
        resultMetric: "",
        details: site.summary,
        highlights: site.highlights,
        domain: site.domain,
        websiteUrl: site.url,
        sortOrder: index,
        published: true,
      },
    });
  }
}

async function main() {
  console.log("Seeding existing portfolios into database...");
  await seedPortfolios();
  const count = await prisma.portfolio.count();
  console.log(`Portfolio seed finished. Total portfolio rows in DB: ${count}`);
}

const isDirectRun =
  typeof process !== "undefined" &&
  process.argv[1]?.includes("seed-portfolio");

if (isDirectRun) {
  main()
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
