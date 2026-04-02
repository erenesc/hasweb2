import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { Features } from "@/components/sections/Features";
import { PageVideoGallery } from "@/components/sections/PageVideoGallery";

export const metadata: Metadata = {
  title: "Hakkımızda | Digital Atelier",
  description:
    "Digital Atelier ekibi, hasarlı araç alımında şeffaflık ve güven odaklı hizmet sunar.",
};

/** Banner zemin — araç / otomotiv teması; kendi görselinizle değiştirebilirsiniz */
const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80";

/** Kurumsal görsel — kendi görsellerinizle değiştirebilirsiniz */
const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad4ab?auto=format&fit=crop&w=1200&q=80";

const VIDEO_IDS = [
  { id: "M7lc1UVf-VE", title: "Tanıtım" },
  { id: "jNQXAC9IVRw", title: "Süreç ve yaklaşım" },
  { id: "aqz-KE-bpKQ", title: "Örnek içerik" },
] as const;

export default function HakkimizdaPage() {
  return (
    <>
      <PageHeader
        title="Hakkımızda"
        description="Digital Atelier olarak hasarlı araç alımında şeffaf süreç, güçlü finansal altyapı ve uzman ekiple yanınızdayız."
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Hakkımızda" },
        ]}
        bannerImage={{
          src: BANNER_IMAGE,
          priority: true,
        }}
      />

      <section className="bg-white py-16 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6 text-base leading-relaxed text-on-surface-variant md:text-lg">
              <p className="text-on-surface">
                Digital Atelier, otomotiv ekspertizi ve hasarlı araç ticaretinde
                on yılı aşkın deneyimi modern dijital süreçlerle birleştirir.
                Amacımız, aracınızın gerçek değerini net biçimde ortaya koymak ve
                satış sürecini sizin için sadeleştirmektir.
              </p>
              <p>
                Ekibimiz; ekspertiz, hukuki evrak ve nakliye koordinasyonunu tek
                çatı altında yönetir. Böylece hem zaman kazanırsınız hem de her
                adımda net bilgi alırsınız.
              </p>
              <p>
                Müşteri memnuniyeti ve güven bizim için operasyonun merkezindedir.
                Tekliflerimizi güncel piyasa verileriyle destekler, sözleşme ve
                ödeme koşullarını baştan sona şeffaf tutarız.
              </p>
              <p>
                Bölgesel ağımız ve anlaşmalı çözüm ortaklarımız sayesinde
                randevudan ödeme anına kadar kesintisiz bir deneyim sunmayı
                hedefliyoruz.
              </p>
            </div>

            <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-200/80">
              <Image
                src={ABOUT_IMAGE}
                alt="Digital Atelier ofis ve kurumsal ortam"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <Features />

      <PageVideoGallery
        heading="Bizi Daha Yakından Tanıyın"
        description="Ekibimizi, çalışma biçimimizi ve müşteri yaklaşımımızı videolarla keşfedin."
        videos={[...VIDEO_IDS]}
      />
    </>
  );
}
