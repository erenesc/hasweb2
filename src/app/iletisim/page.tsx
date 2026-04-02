import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone, Headphones } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactMapSection } from "@/components/contact/ContactMapSection";
import { ContactSocialLinks } from "@/components/contact/ContactSocialLinks";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "İletişim | Digital Atelier",
  description:
    "Digital Atelier ile iletişime geçin: adres, telefon, e-posta ve hızlı iletişim formu.",
};

const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80";

const PHONE_DISPLAY = "+90 (212) 555 01 23";
const PHONE_TEL = "+902125550123";
const WHATSAPP_E164 = "905555555555";

export default function IletisimPage() {
  return (
    <>
      <PageHeader
        title="Bizimle İletişime Geçin"
        description="Sorularınız ve teklif talepleriniz için ekibimize yazın; en kısa sürede dönüş yapalım."
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "İletişim" },
        ]}
        bannerImage={{
          src: BANNER_IMAGE,
          alt: "Müşteri destek ve modern ofis ortamı",
          priority: true,
        }}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-12 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-10 lg:space-y-12">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-on-surface md:text-3xl">
                  İletişim bilgileri
                </h2>
                <p className="mt-4 max-w-md text-on-surface-variant">
                  Ofisimizde veya dijital kanallarımız üzerinden her zaman
                  yanınızdayız.
                </p>
              </div>

              <div className="space-y-8">
                <div className="group flex gap-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                    <MapPin className="h-7 w-7" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface">
                      Genel merkez
                    </h3>
                    <p className="mt-1 text-on-surface-variant">
                      Otostad Plaza, No: 45, Kat: 12
                      <br />
                      Maslak, İstanbul, Türkiye
                    </p>
                  </div>
                </div>

                <div className="group flex gap-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                    <Phone className="h-7 w-7" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface">
                      Telefon
                    </h3>
                    <p className="mt-1 text-on-surface-variant">
                      <Link
                        href={`tel:${PHONE_TEL}`}
                        className="font-semibold text-on-surface hover:text-primary"
                      >
                        {PHONE_DISPLAY}
                      </Link>
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-secondary">
                      <Clock className="h-4 w-4 shrink-0" aria-hidden />
                      Hafta içi: 09:00 – 18:00 · Cumartesi: 10:00 – 14:00
                    </p>
                  </div>
                </div>

                <div className="group flex gap-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                    <Mail className="h-7 w-7" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface">
                      E-posta
                    </h3>
                    <p className="mt-1 text-on-surface-variant">
                      <a
                        href="mailto:info@digitalatelier.com"
                        className="hover:text-primary"
                      >
                        info@digitalatelier.com
                      </a>
                    </p>
                    <p className="mt-1 text-on-surface-variant">
                      <a
                        href="mailto:satis@digitalatelier.com"
                        className="hover:text-primary"
                      >
                        satis@digitalatelier.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <ContactSocialLinks />

              <div className="relative overflow-hidden rounded-2xl border border-outline-variant/15 bg-surface-alt/60 p-8">
                <Headphones
                  className="pointer-events-none absolute -bottom-6 -right-4 h-40 w-40 text-primary/[0.07]"
                  aria-hidden
                />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-on-surface">
                    Hızlı destek hattı
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                    Sorularınız için WhatsApp üzerinden anında yazabilirsiniz;
                    mesajlarınızı düzenli olarak yanıtlıyoruz.
                  </p>
                  <a
                    href={`https://wa.me/${WHATSAPP_E164}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-xl active:scale-[0.99] sm:w-auto sm:px-10"
                  >
                    <MessageCircle className="h-6 w-6 shrink-0" aria-hidden />
                    WhatsApp ile hemen yazın
                  </a>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>

          <ContactMapSection />
        </div>
      </section>
    </>
  );
}
