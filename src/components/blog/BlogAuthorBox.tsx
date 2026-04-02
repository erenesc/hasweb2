import Image from "next/image";
import Link from "next/link";
import { getBlogAuthorLabel } from "@/data/blogPosts";

export function BlogAuthorBox() {
  const name = getBlogAuthorLabel();

  return (
    <section className="mt-16 flex flex-col items-center gap-8 rounded-2xl border border-outline-variant/15 bg-surface-alt/50 p-8 md:flex-row md:items-start md:p-10">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-primary bg-white">
        <Image
          src="/logo.png"
          alt="Digital Atelier"
          width={96}
          height={96}
          className="object-contain p-2"
        />
      </div>
      <div className="text-center md:text-left">
        <h2 className="text-xl font-bold text-on-surface">{name}</h2>
        <p className="mt-3 text-sm leading-relaxed text-on-surface-variant md:text-base">
          Hasarlı araç alımında şeffaf süreç, ekspertiz odaklı değerlendirme ve
          güvenli ödeme ile yanınızdayız. Blog yazılarımız genel bilgilendirme
          amaçlıdır; teklif ve süreç için iletişime geçebilirsiniz.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-4 md:justify-start">
          <Link
            href="/hakkimizda"
            className="text-xs font-bold uppercase tracking-widest text-secondary transition-colors hover:underline"
          >
            Hakkımızda
          </Link>
          <Link
            href="/blog"
            className="text-xs font-bold uppercase tracking-widest text-secondary transition-colors hover:underline"
          >
            Tüm yazılar
          </Link>
        </div>
      </div>
    </section>
  );
}
