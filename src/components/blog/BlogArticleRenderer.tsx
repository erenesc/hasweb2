import { CheckCircle2, TrendingUp } from "lucide-react";
import Image from "next/image";
import type { ArticleBlock } from "@/data/blogPosts";

export type BlogArticleRendererProps = {
  blocks: ArticleBlock[];
};

export function BlogArticleRenderer({ blocks }: BlogArticleRendererProps) {
  return (
    <div
      className="prose prose-slate max-w-none lg:prose-xl prose-headings:scroll-mt-28 prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-on-surface prose-h2:mt-12 prose-h2:mb-6 prose-h3:mt-10 prose-h3:mb-4 prose-p:leading-relaxed prose-p:text-on-surface-variant prose-li:text-on-surface-variant prose-strong:text-on-surface prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-blockquote:border-l-accent prose-blockquote:text-on-surface-variant prose-hr:border-outline-variant/30"
    >
      {blocks.map((block, i) => (
        <BlockRenderer key={i} block={block} />
      ))}
    </div>
  );
}

function BlockRenderer({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "lead":
      return (
        <p className="not-prose mb-8 text-xl font-medium leading-relaxed text-on-surface-variant">
          {block.text}
        </p>
      );
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul className="not-prose my-8 space-y-4">
          {block.items.map((item, j) => (
            <li key={j} className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden
              />
              <span className="text-base leading-relaxed text-on-surface-variant">
                {item}
              </span>
            </li>
          ))}
        </ul>
      );
    case "blockquote":
      return (
        <blockquote className="not-prose my-10 border-l-4 border-accent pl-6 italic text-on-surface-variant">
          {block.text}
        </blockquote>
      );
    case "figure":
      return (
        <figure className="not-prose my-10 overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-alt/30 shadow-sm">
          <div className="relative aspect-video w-full">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 720px"
            />
          </div>
          <figcaption className="border-t border-outline-variant/15 px-4 py-3 text-center text-sm text-on-surface-variant">
            {block.caption}
          </figcaption>
        </figure>
      );
    case "callout":
      return (
        <div className="not-prose my-10 rounded-xl border border-outline-variant/15 bg-surface-alt/50 p-6 md:p-8">
          <h4 className="flex items-center gap-2 text-lg font-bold text-on-surface">
            <TrendingUp className="h-5 w-5 shrink-0 text-secondary" aria-hidden />
            {block.title}
          </h4>
          <p className="mt-4 text-sm leading-relaxed text-on-surface-variant md:text-base">
            {block.body}
          </p>
        </div>
      );
    default:
      return null;
  }
}
