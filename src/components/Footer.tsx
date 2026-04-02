import { Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import Link from "next/link";

const quickMenu = [
  { href: "/ilanlar", label: "Stoktaki Araçlar" },
  { href: "/teklif-al", label: "Hızlı Teklif Al" },
  { href: "/nasil-calisir", label: "Nasıl Çalışır?" },
  { href: "/blog", label: "Blog & Haberler" },
] as const;

const corporate = [
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
  { href: "/kvkk", label: "KVKK Aydınlatma Metni" },
  { href: "/gizlilik-politikasi", label: "Gizlilik Politikası" },
  { href: "/cerez-politikasi", label: "Çerez Politikası" },
] as const;

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/sitemap", label: "Sitemap" },
] as const;

export function Footer() {
  return (
    <footer className="mt-0 w-full bg-accent text-accent-foreground">
      <div className="container py-8 md:py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold tracking-tight md:text-3xl">
                Digital Atelier
              </span>
            </Link>
            <p className="text-lg leading-relaxed text-white/75">
              Türkiye&apos;nin en modern hasarlı araç platformu. 10 yılı aşkın
              tecrübemizle şeffaf, hızlı ve güvenilir otomotiv çözümleri
              sunuyoruz.
            </p>
            <div className="flex gap-4">
              <a
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-all hover:bg-secondary"
                href="#"
                aria-label="Sosyal paylaşım"
              >
                <Share2 className="h-5 w-5" aria-hidden />
              </a>
              <a
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-all hover:bg-secondary"
                href="#"
                aria-label="Web sitesi"
              >
                <Globe className="h-5 w-5" aria-hidden />
              </a>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-base font-bold uppercase tracking-widest text-primary">
              Hızlı Menü
            </h2>
            <ul className="space-y-3 text-lg text-white/75">
              {quickMenu.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="transition-colors hover:text-secondary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-base font-bold uppercase tracking-widest text-primary">
              Kurumsal
            </h2>
            <ul className="space-y-3 text-lg text-white/75">
              {corporate.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="transition-colors hover:text-secondary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-base font-bold uppercase tracking-widest text-primary">
              İletişim
            </h2>
            <ul className="space-y-3 text-lg text-white/75">
              <li className="group flex cursor-pointer items-center gap-3">
                <Phone
                  className="h-5 w-5 shrink-0 text-primary transition-colors group-hover:text-secondary"
                  aria-hidden
                />
                <a
                  href="tel:+90850xxxxxxx"
                  className="transition-colors group-hover:text-white"
                >
                  0850 xxx xx xx
                </a>
              </li>
              <li className="group flex cursor-pointer items-center gap-3">
                <Mail
                  className="h-5 w-5 shrink-0 text-primary transition-colors group-hover:text-secondary"
                  aria-hidden
                />
                <a
                  href="mailto:info@digitalatelier.com"
                  className="transition-colors group-hover:text-white"
                >
                  info@digitalatelier.com
                </a>
              </li>
              <li className="group flex cursor-pointer items-center gap-3">
                <MapPin
                  className="h-5 w-5 shrink-0 text-primary transition-colors group-hover:text-secondary"
                  aria-hidden
                />
                <span className="transition-colors group-hover:text-white">
                  Maslak, İstanbul
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-4 md:mt-10 md:flex-row">
          <p className="text-center text-xs font-medium uppercase tracking-widest text-white/45 md:text-left md:text-sm">
            © {new Date().getFullYear()} Digital Atelier Automotive. All rights
            reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {legal.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-xs font-bold uppercase tracking-widest text-white/45 transition-colors hover:text-secondary md:text-sm"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 bg-black/10 py-3 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/25 md:text-sm">
          Precision in every asset.
        </p>
      </div>
    </footer>
  );
}
