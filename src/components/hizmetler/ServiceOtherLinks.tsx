import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ServiceDetail } from "@/data/servicesDetail";

export type ServiceOtherLinksProps = {
  currentSlug: string;
  allServices: Pick<ServiceDetail, "slug" | "breadcrumbLabel">[];
};

export function ServiceOtherLinks({
  currentSlug,
  allServices,
}: ServiceOtherLinksProps) {
  const others = allServices.filter((s) => s.slug !== currentSlug);

  return (
    <div className="rounded-2xl border border-outline-variant/20 bg-white p-6 shadow-sm">
      <h2 className="text-sm font-bold uppercase tracking-widest text-accent">
        Diğer Hizmetlerimiz
      </h2>
      <ul className="mt-4 space-y-1">
        {others.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/hizmetler/${s.slug}`}
              className="group flex items-center justify-between gap-2 rounded-lg py-2.5 pl-1 pr-1 text-base font-semibold text-on-surface transition-colors hover:bg-surface-alt hover:text-primary"
            >
              <span>{s.breadcrumbLabel}</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-outline transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/hizmetler"
        className="mt-4 inline-block text-sm font-bold text-secondary hover:underline"
      >
        Tüm hizmetler →
      </Link>
    </div>
  );
}
