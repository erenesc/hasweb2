import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BlogListingCard } from "@/components/blog/BlogListingCard";
import type { BlogPost } from "@/data/blogPosts";

export type BlogRelatedPostsProps = {
  posts: BlogPost[];
};

export function BlogRelatedPosts({ posts }: BlogRelatedPostsProps) {
  if (!posts.length) return null;

  return (
    <section className="border-t border-outline-variant/20 bg-surface-alt/50 py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-on-surface md:text-3xl">
              Bunlar da ilginizi çekebilir
            </h2>
            <p className="mt-2 text-on-surface-variant">
              Okuduğunuz konuya yakın diğer yazılarımız.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-bold text-primary transition-colors hover:underline"
          >
            Tüm blog
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogListingCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
