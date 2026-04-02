import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/PageHeader";

/** Sade, soyut doku — kurumsal yasal metin banner’ları için */
const LEGAL_BANNER_IMAGE =
  "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=1920&q=80";

export type LegalTOCEntry = {
  id: string;
  label: string;
};

export type LegalDocumentShellProps = {
  title: string;
  /** Örn. 02.04.2026 */
  lastUpdated: string;
  /** Boşsa içindekiler gösterilmez */
  toc: LegalTOCEntry[];
  children: ReactNode;
};

export function LegalDocumentShell({
  title,
  lastUpdated,
  toc,
  children,
}: LegalDocumentShellProps) {
  return (
    <>
      <PageHeader
        title={title}
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Kurumsal", href: "/hakkimizda" },
          { label: title },
        ]}
        bannerImage={{
          src: LEGAL_BANNER_IMAGE,
          alt: "",
        }}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-16 lg:px-10">
          <p className="text-sm text-slate-500">
            Son güncelleme tarihi: {lastUpdated}
          </p>

          <div className="mt-10 lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {toc.length > 0 ? (
              <aside className="mb-10 lg:col-span-4 xl:col-span-3 lg:mb-0">
                <nav
                  className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5 shadow-sm lg:sticky lg:top-28"
                  aria-label="İçindekiler"
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    İçindekiler
                  </p>
                  <ol className="mt-4 list-none space-y-2.5 p-0 text-sm">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="font-medium text-secondary transition-colors hover:text-secondary/80 hover:underline"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>
            ) : null}

            <div
              className={
                toc.length > 0 ? "lg:col-span-8 xl:col-span-9" : "lg:col-span-12"
              }
            >
              <article
                className={`prose prose-slate max-w-4xl lg:prose-xl prose-headings:scroll-mt-28 prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-slate-900 prose-p:leading-relaxed prose-p:text-slate-800 prose-li:marker:text-slate-600 prose-li:text-slate-800 prose-strong:font-semibold prose-strong:text-slate-900 prose-a:font-semibold prose-a:text-secondary prose-a:no-underline hover:prose-a:underline ${
                  toc.length === 0 ? "mx-auto" : ""
                }`}
              >
                {children}
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
