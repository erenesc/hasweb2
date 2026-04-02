import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/data/blogPosts";
import { formatBlogDate } from "@/data/blogPosts";

export type BlogFeaturedPostProps = {
  post: BlogPost;
};

export function BlogFeaturedPost({ post }: BlogFeaturedPostProps) {
  const meta = `${formatBlogDate(post.publishedAt)} • ${post.readMinutes} dk okuma`;

  return (
    <article className="mb-12 md:mb-14">
      <Link
        href={`/blog/${post.slug}`}
        className="group flex flex-col overflow-hidden rounded-2xl border border-outline-variant/15 bg-white shadow-md outline-none transition-shadow hover:shadow-xl focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:flex-row lg:items-stretch"
      >
        <div className="relative aspect-video w-full shrink-0 overflow-hidden lg:aspect-auto lg:min-h-[280px] lg:w-1/2 xl:min-h-[320px]">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-md">
            Öne çıkan
          </span>
          <span className="absolute bottom-4 left-4 rounded-full bg-on-surface/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm md:text-xs">
            {post.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-center p-6 md:p-8 lg:p-10">
          <p className="text-sm text-on-surface-variant">{meta}</p>
          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-on-surface transition-colors group-hover:text-primary md:text-3xl lg:text-4xl">
            {post.title}
          </h2>
          <p className="mt-4 line-clamp-4 text-base leading-relaxed text-on-surface-variant md:text-lg">
            {post.excerpt}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary md:text-base">
            Yazıyı oku
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
