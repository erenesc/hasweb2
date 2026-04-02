import Link from "next/link";

export function BlogArticleEndCTA() {
  return (
    <div className="not-prose mt-12 rounded-2xl border-2 border-primary/30 bg-linear-to-br from-primary/10 to-accent/10 p-8 text-center shadow-sm md:p-10">
      <h2 className="text-xl font-bold text-on-surface md:text-2xl">
        Aracınızı satmak için hemen teklif alın
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-on-surface-variant md:text-base">
        Ücretsiz ön değerlendirme ile süreci başlatın; uzman ekibimiz size en kısa
        sürede dönüş yapsın.
      </p>
      <Link
        href="/teklif-al"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-8 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-accent/90"
      >
        Teklif iste
      </Link>
    </div>
  );
}
