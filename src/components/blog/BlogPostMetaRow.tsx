import { Calendar, Clock, Tag, User } from "lucide-react";
import {
  formatBlogDate,
  getBlogAuthorLabel,
  type BlogPost,
} from "@/data/blogPosts";

export type BlogPostMetaRowProps = {
  post: BlogPost;
};

export function BlogPostMetaRow({ post }: BlogPostMetaRowProps) {
  const author = getBlogAuthorLabel();

  return (
    <div className="flex flex-col gap-4 border-t border-outline-variant/20 pt-5 md:flex-row md:flex-wrap md:items-center md:gap-x-10 md:gap-y-3 md:border-t-0 md:pt-0">
      <p className="flex items-center gap-2 text-sm font-medium text-on-surface-variant">
        <User className="h-4 w-4 shrink-0 text-accent" aria-hidden />
        <span>
          <span className="text-on-surface/80">Yazar:</span> {author}
        </span>
      </p>
      <p className="flex items-center gap-2 text-sm font-medium text-on-surface-variant">
        <Calendar className="h-4 w-4 shrink-0 text-accent" aria-hidden />
        <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
      </p>
      <p className="flex items-center gap-2 text-sm font-medium text-on-surface-variant">
        <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden />
        <span>{post.readMinutes} dk okuma</span>
      </p>
      <p className="flex items-center gap-2 text-sm font-medium text-on-surface-variant">
        <Tag className="h-4 w-4 shrink-0 text-accent" aria-hidden />
        <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          {post.category}
        </span>
      </p>
    </div>
  );
}
