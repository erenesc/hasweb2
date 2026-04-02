import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  BLOG_SIDEBAR_CATEGORIES,
  type BlogPost,
  getPopularPosts,
} from "@/data/blogPosts";

export function BlogSidebar() {
  const popular = getPopularPosts(5);

  return (
    <aside className="space-y-8 lg:sticky lg:top-28">
      <div className="rounded-2xl border border-outline-variant/15 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-bold uppercase tracking-widest text-secondary">
          Kategoriler
        </h2>
        <ul className="mt-4 space-y-1">
          {BLOG_SIDEBAR_CATEGORIES.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="flex items-center justify-between gap-2 rounded-lg py-2 pl-1 pr-1 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-alt hover:text-primary"
              >
                {label}
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-outline opacity-70"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-outline-variant/15 bg-surface-alt/40 p-6">
        <h2 className="text-sm font-bold uppercase tracking-widest text-secondary">
          Popüler yazılar
        </h2>
        <ul className="mt-4 space-y-4">
          {popular.map((post: BlogPost) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block text-sm font-semibold leading-snug text-on-surface transition-colors hover:text-primary"
              >
                <span className="line-clamp-2">{post.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
