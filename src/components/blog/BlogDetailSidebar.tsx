import Link from "next/link";

/** Blog detay — bülten + göstergeler (Stitch tarzı, Türkçe içerik) */
export function BlogDetailSidebar() {
  return (
    <div className="space-y-10 lg:space-y-12">
      <div className="relative overflow-hidden rounded-2xl bg-accent p-8 text-white shadow-sm">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/25 blur-3xl"
          aria-hidden
        />
        <h2 className="relative z-10 text-xl font-bold md:text-2xl">
          Piyasa bülteni
        </h2>
        <p className="relative z-10 mt-3 text-sm leading-relaxed text-white/80">
          Hasarlı araç alımı ve ekspertiz konularında yeni yazıları e-posta ile
          almak için bize ulaşın; kayıt formu yakında aktif olacak.
        </p>
        <form className="relative z-10 mt-6 space-y-3" action="#" method="post">
          <label htmlFor="sidebar-email" className="sr-only">
            E-posta
          </label>
          <input
            id="sidebar-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ornek@email.com"
            className="w-full rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/45 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="button"
            className="w-full rounded-lg bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Haberdar ol
          </button>
        </form>
        <p className="relative z-10 mt-4 text-center text-[10px] font-bold uppercase tracking-widest text-white/45">
          Digital Atelier içerik güncellemeleri
        </p>
      </div>

      <div className="rounded-2xl border border-outline-variant/15 bg-surface-alt/40 p-8 shadow-sm">
        <h2 className="text-xs font-bold uppercase tracking-wider text-on-surface">
          Hızlı göstergeler
        </h2>
        <div className="mt-6 space-y-6">
          <div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-on-surface-variant">
                Şeffaf teklif süreci
              </span>
              <span className="font-bold text-primary">%92</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-outline-variant/30">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: "92%" }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-on-surface-variant">
                Ortalama dönüş süresi
              </span>
              <span className="font-bold text-secondary">24–48s</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-outline-variant/30">
              <div
                className="h-full rounded-full bg-secondary"
                style={{ width: "62%" }}
              />
            </div>
          </div>
        </div>
        <Link
          href="/teklif-al"
          className="mt-8 inline-flex w-full items-center justify-center rounded-xl border-2 border-primary bg-transparent py-3 text-center text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Teklif al
        </Link>
      </div>
    </div>
  );
}
