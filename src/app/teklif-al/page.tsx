import type { Metadata } from "next";
import Image from "next/image";
import { Clock, ShieldCheck, Wrench } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { TeklifAlForm } from "@/components/teklif/TeklifAlForm";

export const metadata: Metadata = {
  title: "Teklif Al | Digital Atelier",
  description:
    "Hasarlı ve onarılmamış aracınız için hızlı ön değerlendirme talebi oluşturun.",
};

const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80";

const FEATURES = [
  {
    title: "Şeffaf değerleme",
    body: "Bölgesel piyasa verisi ve hasar kapsamı birlikte değerlendirilir.",
    Icon: ShieldCheck,
  },
  {
    title: "Uzman inceleme",
    body: "Tekliflerimiz deneyimli ekibimiz tarafından kontrol edilir.",
    Icon: Wrench,
  },
  {
    title: "Hızlı dönüş",
    body: "Talebiniz iş günü içinde değerlendirilip size iletilir.",
    Icon: Clock,
  },
] as const;

const FEATURE_IMAGE =
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80";

export default function TeklifAlPage() {
  return (
    <>
      <PageHeader
        title="Hemen teklif al"
        description="Onarılmamış hasarlı aracınız için ön bilgi talep edin; ekibimiz size en kısa sürede dönüş yapsın."
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Teklif al" },
        ]}
        bannerImage={{
          src: BANNER_IMAGE,
          alt: "Araç değerleme ve otomotiv",
          priority: true,
        }}
      />

      <main className="bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-12 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-10">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Dijital değerleme
                </p>
                <h2 className="text-3xl font-extrabold leading-tight tracking-tighter text-on-surface md:text-4xl lg:text-5xl">
                  Hasarlı aracınız için
                  <br />
                  <span className="text-primary"> net teklif süreci.</span>
                </h2>
                <p className="max-w-xl text-base font-medium leading-relaxed text-on-surface-variant md:text-lg">
                  Formu eksiksiz doldurun; aracınızın güncel durumu ve piyasa
                  koşullarına göre ön değerlendirme için sizi arayalım.
                </p>
              </div>

              <ul className="space-y-8">
                {FEATURES.map(({ title, body, Icon }) => (
                  <li key={title} className="group flex gap-6">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-primary transition-transform group-hover:scale-110">
                      <Icon className="h-7 w-7" aria-hidden />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold text-on-surface">{title}</h3>
                      <p className="leading-snug text-on-surface-variant">{body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="relative mt-4 aspect-video overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
                <Image
                  src={FEATURE_IMAGE}
                  alt="Otomotiv ve değerleme"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-widest opacity-90">
                    Digital Atelier
                  </p>
                  <p className="mt-1 text-xl font-bold">Şeffaf süreç, güçlü altyapı</p>
                </div>
              </div>
            </div>

            <div className="lg:pt-2">
              <TeklifAlForm />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
