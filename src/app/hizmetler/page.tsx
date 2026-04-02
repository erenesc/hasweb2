import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Hizmetlerimiz | Digital Atelier",
  description:
    "Hasarlı araç alımı, ekspertiz ve fiyatlandırma, ücretsiz çekici ve lojistik hizmetleri.",
};

const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80";

const WHATSAPP = "https://wa.me/905551234567";
const PHONE_DISPLAY = "0555 123 45 67";
const PHONE_TEL = "+905551234567";

const services = [
  {
    title: "Hasarlı Araç Alımı",
    summary:
      "Anında nakit ödeme ve şeffaf ekspertiz ile aracınızı değerinde satın alıyoruz; operasyonel riski biz üstleniyoruz.",
    imageSrc:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "İş görüşmesi ve el sıkışma — nakit araç alımı",
    href: "/hizmetler/hasarli-arac-alimi",
  },
  {
    title: "Ekspertiz & Analiz",
    summary:
      "Tablet ve modern ekipmanla hasar kapsamını ve piyasa değerini sahada profesyonelce ölçüyor, net rapor sunuyoruz.",
    imageSrc:
      "https://images.unsplash.com/photo-1581092160562-40aa08f78845?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Araç başında tablet ile inceleme yapan uzman",
    href: "/hizmetler/ekspertiz-analiz",
  },
  {
    title: "Ücretsiz Çekici",
    summary:
      "Türkiye genelinde kapınızdan ücretsiz çekici ile aracınızı güvenle teslim alıp süreci tek merkezden yönetiyoruz.",
    imageSrc:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Yolda çekici ile taşınan otomobil",
    href: "/hizmetler/ucretsiz-cekici",
  },
] as const;

export default function HizmetlerPage() {
  return (
    <>
      <PageHeader
        title="Profesyonel Hizmetlerimiz"
        description="Hasarlı araç alımından ücretsiz lojistiğe kadar tüm süreçte yanınızdayız; şeffaf süreç ve güçlü operasyon ağıyla güvenilir çözümler sunuyoruz."
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Hizmetler" },
        ]}
        bannerImage={{
          src: BANNER_IMAGE,
          alt: "Otomotiv ve lojistik operasyonları",
          priority: true,
        }}
      />

      <section className="bg-white">
        <div className="container py-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {services.map(
              ({ title, summary, imageSrc, imageAlt, href }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg outline-none transition-all duration-300 ease-out hover:-translate-y-3 hover:shadow-2xl motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div className="relative aspect-16/10 w-full overflow-hidden rounded-t-2xl">
                    <Image
                      src={imageSrc}
                      alt={imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="relative flex flex-1 flex-col p-6 md:p-8">
                    <h2 className="mb-3 text-xl font-bold tracking-tight text-on-surface md:text-2xl">
                      {title}
                    </h2>
                    <p className="mb-6 flex-1 text-base leading-relaxed text-on-surface-variant">
                      {summary}
                    </p>
                    <div className="mt-auto flex items-end justify-between gap-4">
                      <span className="text-sm font-bold text-primary md:text-base">
                        Detayları Gör →
                      </span>
                      <span
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md shadow-primary/25 transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                        aria-hidden
                      >
                        <ArrowRight className="h-5 w-5" strokeWidth={2.25} />
                      </span>
                    </div>
                  </div>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container py-14 lg:py-16">
          <div className="flex flex-col items-stretch justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
            <p className="max-w-2xl text-center text-2xl font-bold leading-snug lg:text-left lg:text-3xl">
              Hizmetlerimiz hakkında daha fazla bilgi mi lazım?
            </p>
            <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center lg:shrink-0 lg:justify-end">
              <Link
                href={`tel:${PHONE_TEL}`}
                className="inline-flex min-h-13 items-center justify-center rounded-xl border-2 border-white/80 bg-white/10 px-8 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Bizi Arayın ({PHONE_DISPLAY})
              </Link>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center rounded-xl bg-white px-8 text-base font-bold text-primary shadow-lg shadow-black/15 transition-colors hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                WhatsApp Destek
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
