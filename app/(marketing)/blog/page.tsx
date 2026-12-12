import Link from "next/link";
import type { Metadata } from "next";
import { getCategoryList, getPaginatedPosts } from "@/lib/posts";
import PostCard from "@/components/blog/post-card";
import SearchBar from "@/components/blog/search-bar";
import Pagination from "@/components/blog/pagination";
import JsonLd from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { getBlogIndexSchemaGraph } from "@/lib/seo/schema";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const revalidate = 600;

interface BlogPageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const params = await searchParams;
  const searchVal = (params.search || "").trim();
  const pageNum = Math.max(1, parseInt(params.page || "1", 10) || 1);

  if (searchVal) {
    return buildMetadata({
      title: `Hasil Pencarian "${searchVal}" di Blog`,
      description: `Menampilkan hasil pencarian artikel AI Social Media Marketing untuk kata kunci "${searchVal}".`,
      path: "/blog",
      image: "/og/blog",
      noIndex: true,
    });
  }

  return buildMetadata({
    title:
      pageNum > 1
        ? `Blog AI Marketing, Website SEO & GEO, dan Sistem Digital - Halaman ${pageNum}`
        : "Blog AI Marketing, Website SEO & GEO, dan Sistem Digital",
    description:
      "Wawasan praktis penerapan AI untuk social media marketing, strategi Website SEO & GEO (AI Search), serta pengembangan sistem Web & Mobile App untuk bisnis dan brand.",
    path: pageNum > 1 ? `/blog?page=${pageNum}` : "/blog",
    image: "/og/blog",
  });
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const searchVal = (params.search || "").trim();
  const pageVal = Math.max(1, parseInt(params.page || "1", 10) || 1);

  const [paginated, categories] = await Promise.all([
    getPaginatedPosts({
      search: searchVal,
      page: pageVal,
      limit: 6,
    }),
    getCategoryList(),
  ]);

  return (
    <>
      <JsonLd data={getBlogIndexSchemaGraph(paginated.posts)} />

      <Section
        variant="default"
        spacing="none"
        className="pt-8 pb-20 md:pt-12 md:pb-24"
      >
        <Container size="xl">
          <Breadcrumb
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]}
            className="mb-8"
          />

          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
              Wawasan AI Marketing, SEO &amp; Sistem Digital
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed">
              Panduan taktis penerapan AI untuk konten Instagram &amp; TikTok,
              strategi Website SEO &amp; GEO (AI Search), serta perancangan sistem
              aplikasi bisnis bagi Bisnis &amp; Brand Anda.
            </p>
          </div>

          <div className="mb-12 space-y-5">
            <SearchBar />

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mr-1">
                Kategori:
              </span>
              <Link
                href="/blog"
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  !searchVal
                    ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                }`}
              >
                Semua
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/blog/category/${cat.slug}`}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {paginated.posts.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginated.posts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>

              <Pagination
                currentPage={paginated.currentPage}
                totalPages={paginated.totalPages}
                baseUrl="/blog"
                searchParams={searchVal ? { search: searchVal } : {}}
              />
            </>
          ) : (
            <div className="text-center py-16 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
              <p className="text-zinc-500 dark:text-zinc-400 text-base font-medium">
                Tidak ada artikel yang cocok dengan pencarian Anda.
              </p>
              <Link
                href="/blog"
                className="inline-block mt-3 text-sm font-semibold text-zinc-950 dark:text-zinc-100 underline underline-offset-4"
              >
                Reset Pencarian
              </Link>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
