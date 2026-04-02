import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Landmark, LineChart, MessageCircle, Send, Truck } from "lucide-react";
import { NasilCalisirMiniFaq } from "@/components/nasil-calisir/NasilCalisirMiniFaq";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Nasıl Çalışır? | Digital Atelier",
  description:
    "Hasarlı aracınızı satmak için adım adım süreç: bilgi gönderimi, teklif, ücretsiz ekspertiz ve çekici, noter ve ödeme.",
};

const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1920&q=80";

const WHATSAPP_HREF =
  "https://wa.me/905551234567?text=Merhaba%2C%20%22Nas%C4%B1l%20%C3%87al%C4%B1%C5%9F%C4%B1r%22%20sayfas%C4%B1ndan%20yaz%C4%B1yorum.";

const STEPS = [
  {
    step: 1,
    title: "Bilgileri gönderin",
    Icon: Send,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Telefon ile araç bilgisi paylaşımı",
    body: (
      <>
        Aracınızın fotoğraflarını ve temel bilgilerini web sitemizdeki formdan veya{" "}
        <strong className="font-bold text-primary">WhatsApp</strong> hattımızdan
        güvenle iletin. Eksik görülen bilgiler için sizi kısa sürede ararız.
      </>
    ),
  },
  {
    step: 2,
    title: "Teklifimizi alın",
    Icon: LineChart,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Piyasa analizi ve değerleme",
    body: (
      <>
        Uzman ekibimiz yaklaşık{" "}
        <strong className="font-bold text-on-surface">1 saat içinde</strong>{" "}
        aracınızın durumunu ve piyasa değerini analiz eder; size net ve yazılı en
        iyi teklifi sunar.
      </>
    ),
  },
  {
    step: 3,
    title: "Ücretsiz ekspertiz ve çekici",
    Icon: Truck,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Çekici ile araç taşıma",
    body: (
      <>
        Teklifimizi onayladığınızda, Türkiye&apos;nin her yerinden{" "}
        <strong className="font-bold text-primary">ücretsiz çekici</strong>{" "}
        hizmetimiz ve yerinde veya merkez{" "}
        <strong className="font-bold text-primary">ekspertiz</strong> ile
        aracınızı adresinizden teslim alıyoruz.
      </>
    ),
  },
  {
    step: 4,
    title: "Noter ve ödeme",
    Icon: Landmark,
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Ödeme ve işlem tamamlama",
    body: (
      <>
        Noter huzurunda satış işlemleri tamamlandığı anda{" "}
        <strong className="font-bold text-primary">anında ödeme</strong> —
        nakit veya banka havalesiyle hesabınıza geçer; masraf kalemleri önceden
        şeffaf şekilde paylaşılır.
      </>
    ),
  },
] as const;

export default function NasilCalisirPage() {
  return (
    <>
      <PageHeader
        title="Aracınızı Nasıl Satarsınız?"
        description="Dört adımda şeffaf süreç: bilgi paylaşımından teklife, ücretsiz çekiciden noter ve ödemeye kadar yanınızdayız."
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Nasıl Çalışır?" },
        ]}
        bannerImage={{
          src: BANNER_IMAGE,
          alt: "Modern ofis ve iş süreçleri",
          priority: true,
        }}
      />

      <section className="bg-white" aria-labelledby="surec-baslik">
        <div className="container py-16">
          <h2 id="surec-baslik" className="sr-only">
            Satış süreci adımları
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-on-surface-variant md:text-xl">
            Aşağıdaki yol haritası, aracınızı satarken izleyeceğiniz ana
            aşamaları özetler.
          </p>

          <div className="relative">
            {/* Masaüstü: yatay kesik çizgiler adımlar arası */}
            <div className="hidden lg:block">
              {STEPS.map((step, index) => (
                <div key={step.step}>
                  {index > 0 ? (
                    <div
                      className="my-10 border-t border-dashed border-primary/30"
                      aria-hidden
                    />
                  ) : null}
                  <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
                    <div
                      className={
                        index % 2 === 1 ? "lg:order-2" : "lg:order-1"
                      }
                    >
                      <StepCardContent step={step} />
                    </div>
                    <div
                      className={
                        index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                      }
                    >
                      <StepImage step={step} />
                    </div>
                  </article>
                </div>
              ))}
            </div>

            {/* Mobil / tablet: dikey timeline */}
            <div className="lg:hidden">
              {STEPS.map((step, index) => (
                <div key={step.step} className="relative flex gap-4 pb-2">
                  <div className="flex w-12 shrink-0 flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground shadow-md shadow-primary/25">
                      {step.step}
                    </div>
                    {index < STEPS.length - 1 ? (
                      <div
                        className="mt-2 min-h-[3rem] flex-1 border-l-2 border-dashed border-primary/35"
                        aria-hidden
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1 pb-10">
                    <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                      <step.Icon className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-bold text-on-surface">
                      {step.title}
                    </h3>
                    <div className="mt-3 text-base leading-relaxed text-on-surface-variant">
                      {step.body}
                    </div>
                    <div className="relative mt-6 aspect-video overflow-hidden rounded-2xl shadow-md ring-1 ring-outline-variant/10">
                      <Image
                        src={step.image}
                        alt={step.imageAlt}
                        fill
                        className="object-cover"
                        sizes="100vw"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NasilCalisirMiniFaq />

      <section className="border-t border-outline-variant/15 bg-linear-to-br from-primary/12 via-white to-secondary/10 py-16 md:py-20">
        <div className="container text-center">
          <h2 className="text-2xl font-bold tracking-tight text-on-surface md:text-3xl">
            Süreci başlatmaya hazır mısınız?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-on-surface-variant md:text-lg">
            Birkaç dakikada bilgilerinizi iletin; ekibimiz size en kısa sürede
            dönüş yapsın.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <Link
              href="/teklif-al"
              className="inline-flex min-h-13 items-center justify-center rounded-xl bg-primary px-10 text-base font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-colors hover:bg-primary/90"
            >
              Hemen Teklif Al
            </Link>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border-2 border-secondary bg-white px-10 text-base font-bold text-secondary transition-colors hover:bg-secondary/5"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              WhatsApp ile Sor
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function StepCardContent({
  step,
}: {
  step: (typeof STEPS)[number];
}) {
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-lg font-black text-primary-foreground shadow-lg shadow-primary/20">
          {step.step}
        </span>
        <span className="rounded-full bg-outline-variant/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-outline">
          Adım {step.step}
        </span>
      </div>
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
        <step.Icon className="h-6 w-6" strokeWidth={2} />
      </div>
      <h3 className="text-2xl font-bold tracking-tight text-on-surface md:text-3xl">
        {step.title}
      </h3>
      <div className="mt-4 text-lg leading-relaxed text-on-surface-variant">
        {step.body}
      </div>
    </div>
  );
}

function StepImage({ step }: { step: (typeof STEPS)[number] }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-md ring-1 ring-outline-variant/10">
      <Image
        src={step.image}
        alt={step.imageAlt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  );
}
