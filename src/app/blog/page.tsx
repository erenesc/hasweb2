import type { Metadata } from "next";
import Link from "next/link";
import { BlogFeaturedPost } from "@/components/blog/BlogFeaturedPost";
import { BlogListingCard } from "@/components/blog/BlogListingCard";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  getFeaturedPost,
  getPaginatedGridPosts,
} from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Blog | Hasarlı Araç Dünyasından Haberler | Digital Atelier",
  description:
    "Hasarlı araç alımı, ekspertiz, mevzuat ve sektör haberleri; güncel yazılar ve rehberler.",
};

const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1521587760476-6fc12f1fdd6b?auto=format&fit=crop&w=1920&q=80";

type PageProps = {
  searchParams: Promise<{ page?: string; cat?: string }>;
};

export default async function BlogPage({ searchParams }: PageProps) {
  const { page: pageStr, cat } = await searchParams;
  const pageNum = Math.max(1, parseInt(pageStr ?? "1", 10) || 1);

  const featured = getFeaturedPost();
  const { posts, totalPages, currentPage } = getPaginatedGridPosts(
    pageNum,
    cat ?? null,
  );

  const showFeatured = currentPage === 1 && !cat;

  return (
    <>
      <PageHeader
        title="Hasarlı Araç Dünyasından Güncel Haberler"
        description="Sektör analizleri, rehber yazılar ve mevzuat özetleri ile hasarlı araç ticaretinde güncel kalın."
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Blog" },
        ]}
        bannerImage={{
          src: BANNER_IMAGE,
          alt: "Kütüphane ve çalışma ortamı",
          priority: true,
        }}
      />

      <div className="bg-white">
        <div className="container py-16">
          {showFeatured ? <BlogFeaturedPost post={featured} /> : null}

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-9">
              {posts.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-outline-variant/30 bg-surface-alt/50 py-16 text-center text-on-surface-variant">
                  Bu kriterlere uygun yazı bulunamadı.{" "}
                  <Link href="/blog" className="font-semibold text-primary underline">
                    Tüm yazılara dön
                  </Link>
                </p>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                      <BlogListingCard key={post.slug} post={post} />
                    ))}
                  </div>
                  <BlogPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    cat={cat ?? null}
                  />
                </>
              )}
            </div>
            <div className="lg:col-span-3">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
