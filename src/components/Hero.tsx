import Image from "next/image";
import Link from "next/link";
import { QuickQuoteForm } from "@/components/ui/QuickQuoteForm";

const customerAvatars = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDGV_vwj_FVC0ZLmy8IlV0Ln8ft_fTZ58vcfl-oAhH6jlxvGNZ9JzpPjGbCCZpQlYR9tTkkufWGvqg4KuG160Fsu9nrT1hcIfYfvOZ_mnoFdeKwBTo0-XZpNs9JS-l337nyvwfEkGko4s6u5oZDkMIVo-tnfq3WcioJZSQFuzM8jGFnWKU1oMqaidJWMa8Xirbzjs1Qu48XIYyf6YvV-AquVEMuX1--nh7J69jkV1-A8p_i5K9a4CNpyGhH_GBEj2Ga7mejnClyja_5",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBkxF7gH4DhtThxJML8jPF85IqEDvHms9pLZ4Wshz2BH5Rp6dlHssjPMJOq64EBmNEqMB9PBpj2Q1G62uq3Xqjoy5oGJ0bHC_vogxdQDa4aATkN2LGcGG0hmgqc5jOOpfAEdh4DjCvta6Ji_cyKXLyi0XsoFwrmbZzlpu5T3P9rOxnD1jCushMJGBl03ODz-ozKioDFNDEFSjy8BusL2--ll7NQJOxrH2jdoleGxJb9dGVx-FavbngZRa-i3g2RepmwwuTrGO_YoOqY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD5Ntel7wdCsqgJ4AZ-GpjUxz8NdAQ8m0yrhEjfoyQNg4URQHlMB2z4vzTkCXHUAsCT1zF6A2rNCZhCx3ZbJc5L0t1r6kYzzpcXT_bydbMbz3i6twRp3ugtGVxwMQOArWSZZ9bbv5S-v9F58vZbN_lRl1VHXJGfS94tcOllOMmeswkUKWjMbasedAQ2cfAOqAOsqspjx9jPq6l5Evs5wPKhWTDS1WWqU59cfumBDomDYnuQKhVHICc8cDPNr_5LPJ4XL5xleHB-uVcj",
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-0 items-center overflow-hidden bg-surface-alt/50 py-8 md:py-10 lg:min-h-[720px] lg:py-12">
      {/*
        z-0 / z-10: negatif z-index yerine — gradient her zaman içerik altında, üst üste binme hatası olmaz.
        Önceki tasarımda orta duraklar %97 beyaza yakındı; bu yüzden zemin düz beyaz görünüyordu.
      */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-linear-to-bl from-primary/25 from-0% via-primary/8 via-25% via-background via-45% to-secondary/25 to-100%"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-linear-to-tr from-transparent from-40% via-accent/12 via-70% to-secondary/18 to-100%"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-size-[20px_20px] opacity-40 [background-image:radial-gradient(#73796840_1px,transparent_1px)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 z-0 h-[min(70vw,520px)] w-[min(85vw,640px)] rounded-full bg-linear-to-bl from-primary/35 via-secondary/20 to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-16 z-0 h-[min(60vw,420px)] w-[min(70vw,520px)] rounded-full bg-linear-to-tr from-accent/30 via-secondary/15 to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-0 w-[min(100%,28rem)] opacity-25 sm:w-[32rem] md:opacity-20"
        aria-hidden
      >
        <svg
          viewBox="0 0 400 200"
          className="h-auto w-full text-accent"
          fill="currentColor"
        >
          <path d="M50 140c0-20 15-35 35-40l25-8c8-25 35-45 65-45h90c30 0 55 18 65 42l40 12c18 5 30 22 30 41v20H50v-22zm240-60c-11 0-20 9-20 20s9 20 20 20 20-9 20-20-9-20-20-20zm-160 0c-11 0-20 9-20 20s9 20 20 20h120c11 0 20-9 20-20s-9-20-20-20H130z" />
        </svg>
      </div>

      <div className="relative z-10 container grid w-full grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="space-y-4 md:space-y-5">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-primary sm:text-sm">
            Premium Marketplace
          </span>
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-on-surface sm:text-5xl md:text-6xl lg:text-7xl">
            Aracınızı{" "}
            <span className="text-primary">En İyi Fiyatla</span>,{" "}
            <br className="hidden sm:block" />
            <span className="text-primary">Hasarlı Haliyle</span> Satın
          </h1>
          <p className="max-w-xl text-base font-normal leading-relaxed text-on-surface-variant md:text-lg md:leading-relaxed">
            Zaman kaybetmeyin, ekspertiz süreçleriyle uğraşmayın. Digital Atelier
            ile hasarlı aracınızın değerini profesyonelce belirleyelim ve 24
            saat içinde ödemenizi yapalım.
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/ilanlar"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-secondary px-6 py-3 text-base font-bold tracking-tight text-secondary-foreground shadow-md transition-all hover:bg-secondary/90 hover:shadow-lg active:scale-[0.98] md:px-8 md:py-3.5 md:text-lg"
              >
                İlanları İncele
              </Link>
              <Link
                href="/teklif-al"
                className="inline-flex shrink-0 items-center justify-center rounded-xl border-2 border-accent bg-transparent px-6 py-3 text-base font-bold tracking-tight text-accent transition-all hover:bg-accent/5 active:scale-[0.98] md:px-8 md:py-3.5 md:text-lg"
              >
                Teklif Al
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <div className="flex -space-x-3">
                {customerAvatars.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={48}
                    height={48}
                    className="h-11 w-11 rounded-full border-[3px] border-white object-cover shadow-sm sm:h-12 sm:w-12"
                    unoptimized
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-on-surface-variant md:text-base">
                <span className="font-bold text-primary">5000+</span> Mutlu
                Müşteri
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-full justify-center lg:justify-end">
          <QuickQuoteForm className="w-full max-w-xl" />
        </div>
      </div>
    </section>
  );
}
