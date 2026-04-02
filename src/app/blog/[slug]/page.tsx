import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogArticleEndCTA } from "@/components/blog/BlogArticleEndCTA";
import { BlogArticleRenderer } from "@/components/blog/BlogArticleRenderer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { BlogDetailSidebar } from "@/components/blog/BlogDetailSidebar";
import { BlogPostMetaRow } from "@/components/blog/BlogPostMetaRow";
import { BlogRelatedPosts } from "@/components/blog/BlogRelatedPosts";
import { BlogShareBar } from "@/components/blog/BlogShareBar";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  BLOG_POSTS,
  getArticleBlocks,
  getPostBySlug,
  getRelatedPosts,
} from "@/data/blogPosts";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** İç sayfalarla uyumlu genel blog banner’ı (öne çıkan görsel ayrı bölümde). */
const BLOG_DETAIL_BANNER =
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

function breadcrumbTitle(title: string) {
  return title.length > 48 ? `${title.slice(0, 45)}…` : title;
}

function shareUrlForSlug(slug: string): string {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  return base ? `${base}/blog/${slug}` : "";
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Yazı bulunamadı | Digital Atelier" };
  }
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const canonical = base ? `${base}/blog/${slug}` : undefined;
  return {
    title: `${post.title} | Digital Atelier Blog`,
    description: post.excerpt,
    ...(canonical ? { alternates: { canonical } } : {}),
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const blocks = getArticleBlocks(post);
  const related = getRelatedPosts(slug, 3);
  const shareUrl = shareUrlForSlug(slug);

  return (
    <>
      <PageHeader
        title={post.title}
        belowTitle={<BlogPostMetaRow post={post} />}
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: breadcrumbTitle(post.title) },
        ]}
        bannerImage={{
          src: BLOG_DETAIL_BANNER,
          alt: "",
          priority: true,
        }}
      />

      <section className="border-b border-slate-200/80 bg-white" aria-label="Öne çıkan görsel">
        <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-2 lg:px-10 lg:pt-10">
          <div className="relative aspect-21/9 min-h-[200px] w-full overflow-hidden rounded-2xl bg-slate-200 shadow-md ring-1 ring-black/5">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1440px) 100vw, 1440px"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 py-10 lg:px-10 lg:py-16">
        <div className="lg:hidden">
          <p className="mb-3 text-center text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            Paylaş
          </p>
          <BlogShareBar
            url={shareUrl}
            title={post.title}
            variant="horizontal"
            className="mb-10"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="hidden lg:col-span-1 lg:block">
            <div className="sticky top-32">
              <BlogShareBar url={shareUrl} title={post.title} />
            </div>
          </aside>

          <div className="lg:col-span-7">
            <article>
              <BlogArticleRenderer blocks={blocks} />
              <hr className="not-prose my-16 border-outline-variant/30" />
              <BlogAuthorBox />
              <BlogArticleEndCTA />
              <div className="not-prose mt-12 border-t border-outline-variant/20 pt-10">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 font-bold text-primary transition-colors hover:underline"
                >
                  <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden />
                  Tüm yazılara dön
                </Link>
              </div>
            </article>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <BlogDetailSidebar />
            </div>
          </aside>
        </div>
      </div>

      <BlogRelatedPosts posts={related} />
    </>
  );
}
