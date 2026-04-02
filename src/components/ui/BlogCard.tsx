import Image from "next/image";
import Link from "next/link";

export type BlogCardProps = {
  href: string;
  imageUrl: string;
  imageAlt: string;
  category: string;
  title: string;
  excerpt: string;
  className?: string;
};

export function BlogCard({
  href,
  imageUrl,
  imageAlt,
  category,
  title,
  excerpt,
  className = "",
}: BlogCardProps) {
  return (
    <article className={className}>
      <Link
        href={href}
        className="group block h-full outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-xl">
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
          />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary">
          {category}
        </span>
        <h3 className="mt-2 text-xl font-bold leading-tight text-on-surface transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-on-surface-variant line-clamp-2 md:text-base">
          {excerpt}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all group-hover:gap-2">
          Devamını Oku
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </Link>
    </article>
  );
}
