import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  /** Son öğede genelde verilmez */
  href?: string;
};

export type PageHeaderProps = {
  title: string;
  /** Boş bırakılırsa özet paragrafı gösterilmez (ör. blog detayda meta satırı yeterliyse). */
  description?: string;
  /** H1’in hemen altında ek alan (ör. yazar / tarih / kategori satırı). */
  belowTitle?: ReactNode;
  breadcrumbs: BreadcrumbItem[];
  /** Opsiyonel tam genişlik banner zemin görseli (ör. araç / otomotiv) */
  bannerImage?: {
    src: string;
    /** Boş veya yok: dekoratif arka plan */
    alt?: string;
    priority?: boolean;
  };
};

export function PageHeader({
  title,
  description,
  belowTitle,
  breadcrumbs,
  bannerImage,
}: PageHeaderProps) {
  return (
    <header
      className={`relative overflow-hidden border-b border-slate-200/80 ${
        bannerImage ? "bg-slate-200" : "bg-slate-50"
      }`}
    >
      {bannerImage ? (
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden={!bannerImage.alt}
        >
          <Image
            src={bannerImage.src}
            alt={bannerImage.alt ?? ""}
            fill
            priority={bannerImage.priority}
            className="object-cover object-[center_42%] md:object-[center_38%]"
            sizes="100vw"
          />
          {/* Metin okunabilirliği: soldan daha opak, sağda görsel görünür */}
          <div
            className="absolute inset-0 bg-linear-to-r from-white via-white/92 to-white/55 md:from-slate-50 md:via-slate-50/90 md:to-slate-50/45"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-slate-50/30"
            aria-hidden
          />
        </div>
      ) : null}
      <div className="container relative z-10 py-12 lg:py-16">
        <nav
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-on-surface-variant"
          aria-label="Sayfa konumu"
        >
          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <span key={`${item.label}-${index}`} className="flex items-center gap-2">
                {index > 0 && (
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-outline opacity-60"
                    aria-hidden
                  />
                )}
                {isLast || !item.href ? (
                  <span
                    className="font-medium text-on-surface"
                    aria-current={isLast ? "page" : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>
        <h1 className="text-3xl font-bold tracking-tight text-on-surface md:text-4xl lg:text-5xl">
          {title}
        </h1>
        {belowTitle ? (
          <div className="mt-5 md:mt-6">{belowTitle}</div>
        ) : null}
        {description ? (
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-on-surface-variant md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
