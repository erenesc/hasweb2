"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";

const subjectOptions = [
  { value: "teklif", label: "Hasarlı araç alımı / teklif" },
  { value: "ekspertiz", label: "Ekspertiz hakkında" },
  { value: "satis", label: "Satış ve envanter" },
  { value: "teknik", label: "Teknik destek" },
  { value: "diger", label: "Diğer" },
] as const;

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-on-surface outline-none transition-shadow placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/25";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(false), 5500);
    return () => window.clearTimeout(t);
  }, [toast]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setToast(true);
      e.currentTarget.reset();
    }, 650);
  }

  return (
    <>
      {toast ? (
        <div
          className="fixed bottom-6 left-4 right-4 z-50 flex justify-center md:left-auto md:right-8 md:justify-end"
          role="status"
          aria-live="polite"
        >
          <div className="pointer-events-auto flex max-w-md items-start gap-3 rounded-2xl border border-primary/25 bg-white p-4 shadow-xl shadow-slate-900/10 ring-1 ring-primary/10">
            <CheckCircle2
              className="h-6 w-6 shrink-0 text-primary"
              aria-hidden
            />
            <div>
              <p className="font-bold text-on-surface">Mesajınız başarıyla iletildi</p>
              <p className="mt-1 text-sm text-on-surface-variant">
                En kısa sürede sizinle iletişime geçeceğiz.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <div className="rounded-2xl border border-outline-variant/10 bg-surface-alt/40 p-8 shadow-sm md:p-10">
        <h2 className="text-2xl font-bold tracking-tight text-on-surface md:text-3xl">
          Hızlı iletişim formu
        </h2>
        <p className="mt-2 text-sm text-on-surface-variant md:text-base">
          Formu doldurun; ekibimiz mesajınızı iletsin.
        </p>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant"
              >
                Ad soyad
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Adınız Soyadınız"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="contact-phone"
                className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant"
              >
                Telefon
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+90 5xx xxx xx xx"
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-email"
              className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant"
            >
              E-posta
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="ornek@email.com"
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-subject"
              className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant"
            >
              Konu
            </label>
            <select
              id="contact-subject"
              name="subject"
              required
              className={`${inputClass} cursor-pointer appearance-none bg-size-[1.25rem] bg-position-[right_0.75rem_center] bg-no-repeat pr-10`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23737968' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
              }}
              defaultValue=""
            >
              <option value="" disabled>
                Konu seçin
              </option>
              {subjectOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-message"
              className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant"
            >
              Mesajınız
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder="Size nasıl yardımcı olabiliriz?"
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={pending}
              className="flex w-full min-h-13 items-center justify-center gap-2 rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-80"
            >
              {pending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                  Gönderiliyor…
                </>
              ) : (
                "Mesajı gönder"
              )}
            </button>
            <p className="mt-4 text-center text-[11px] font-medium italic leading-relaxed text-on-surface-variant">
              * Kişisel verileriniz KVKK kapsamında korunmaktadır. Gönder’e basarak{" "}
              <Link
                href="/kvkk"
                className="font-semibold text-accent underline-offset-2 hover:underline"
              >
                aydınlatma metnimizi
              </Link>{" "}
              okuduğunuzu kabul etmiş sayılırsınız.
            </p>
          </div>
        </form>
      </div>
    </>
  );
}
