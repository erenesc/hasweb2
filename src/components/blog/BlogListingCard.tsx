import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/data/blogPosts";
import { formatBlogDate } from "@/data/blogPosts";

export type BlogListingCardProps = {
  post: BlogPost;
};

export function BlogListingCard({ post }: BlogListingCardProps) {
  const meta = `${formatBlogDate(post.publishedAt)} • ${post.readMinutes} dk okuma`;

  return (
    <article className="h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-outline-variant/15 bg-white shadow-sm outline-none transition-shadow duration-300 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <span className="absolute left-3 top-3 rounded-full bg-on-surface/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm md:left-4 md:top-4 md:text-xs">
            {post.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <p className="text-xs text-on-surface-variant md:text-sm">{meta}</p>
          <h2 className="mt-2 text-xl font-bold leading-snug text-on-surface transition-colors group-hover:text-primary">
            {post.title}
          </h2>
          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-on-surface-variant md:text-base">
            {post.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}
