import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

function buildHref(page: number, cat?: string | null): string {
  const params = new URLSearchParams();
  if (cat) params.set("cat", cat);
  if (page > 1) params.set("page", String(page));
  const q = params.toString();
  return q ? `/blog?${q}` : "/blog";
}

export type BlogPaginationProps = {
  currentPage: number;
  totalPages: number;
  cat?: string | null;
};

export function BlogPagination({
  currentPage,
  totalPages,
  cat,
}: BlogPaginationProps) {
  if (totalPages <= 1) return null;

  const pageNums = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
      aria-label="Sayfa numaraları"
    >
      {currentPage > 1 ? (
        <Link
          href={buildHref(currentPage - 1, cat)}
          className="inline-flex h-11 items-center gap-1 rounded-xl border border-outline-variant/25 bg-white px-4 text-sm font-semibold text-on-surface transition-colors hover:border-primary/40 hover:text-primary"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          Önceki
        </Link>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {pageNums.map((p) => (
          <Link
            key={p}
            href={buildHref(p, cat)}
            className={`flex h-11 min-w-11 items-center justify-center rounded-xl border text-sm font-bold transition-colors ${
              p === currentPage
                ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "border-outline-variant/25 bg-white text-on-surface hover:border-primary/40 hover:text-primary"
            }`}
            aria-current={p === currentPage ? "page" : undefined}
          >
            {p}
          </Link>
        ))}
      </div>

      {currentPage < totalPages ? (
        <Link
          href={buildHref(currentPage + 1, cat)}
          className="inline-flex h-11 items-center gap-1 rounded-xl border border-outline-variant/25 bg-white px-4 text-sm font-semibold text-on-surface transition-colors hover:border-primary/40 hover:text-primary"
        >
          Sonraki
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Link>
      ) : null}
    </nav>
  );
}
