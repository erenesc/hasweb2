"use client";

import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  Shield,
} from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";

const damageOptions = [
  { value: "", label: "Hasar durumunu seçin" },
  { value: "hafif", label: "Hafif hasar (kaporta / boya)" },
  { value: "orta", label: "Orta hasar" },
  { value: "agir", label: "Ağır hasar" },
  { value: "mekanik", label: "Mekanik / şasi hasarı" },
] as const;

export function TeklifAlForm() {
  const [unrepairedOk, setUnrepairedOk] = useState(false);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!unrepairedOk) return;
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setDone(true);
      e.currentTarget.reset();
      setUnrepairedOk(false);
    }, 800);
  }

  return (
    <div className="space-y-6">
      <div
        className="flex gap-4 rounded-2xl border-2 border-red-200 bg-red-50 p-4 shadow-sm md:p-5"
        role="alert"
      >
        <AlertTriangle
          className="h-8 w-8 shrink-0 text-red-600 md:h-10 md:w-10"
          aria-hidden
        />
        <p className="text-base font-bold leading-snug text-red-800 md:text-lg lg:text-xl">
          Firmamız sadece kaza sonrası{" "}
          <span className="uppercase underline decoration-red-400 decoration-2">
            onarılmamış
          </span>{" "}
          araç alımı yapmaktadır.
        </p>
      </div>

      <div className="relative -mx-4 overflow-hidden bg-primary px-4 py-10 sm:mx-0 sm:rounded-4xl sm:p-10 lg:p-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_top_right,white,transparent_55%)]"
          aria-hidden
        />
        <div className="relative z-10">
          <div className="mb-8 space-y-2">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Teklif talebi
            </h2>
            <p className="font-medium text-white/85">
              Aşağıdaki formu doldurun; ön değerlendirme için sizi arayalım.
            </p>
          </div>

          {done ? (
            <div
              className="flex gap-3 rounded-xl border border-white/30 bg-white/15 p-5 text-white backdrop-blur-sm"
              role="status"
            >
              <CheckCircle2 className="h-7 w-7 shrink-0 text-white" aria-hidden />
              <div>
                <p className="font-bold">Talebiniz alındı</p>
                <p className="mt-1 text-sm text-white/90">
                  En kısa sürede sizinle iletişime geçeceğiz.
                </p>
                <button
                  type="button"
                  className="mt-4 text-sm font-bold underline underline-offset-2 hover:text-white/90"
                  onClick={() => setDone(false)}
                >
                  Yeni talep oluştur
                </button>
              </div>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <label className="flex cursor-pointer gap-4 rounded-xl border-2 border-white/40 bg-white/10 p-4 transition-colors hover:bg-white/15 md:p-5">
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0 rounded border-white/50 text-primary focus:ring-2 focus:ring-white"
                  checked={unrepairedOk}
                  onChange={(e) => setUnrepairedOk(e.target.checked)}
                  required
                />
                <span className="text-base font-bold leading-snug text-white md:text-lg">
                  Aracım kaza sonrası onarılmamıştır ve orijinal hasarlı
                  durumdadır.
                </span>
              </label>

              <fieldset
                disabled={!unrepairedOk}
                className="min-w-0 space-y-6 border-0 p-0 disabled:opacity-55"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="qa-brand"
                      className="ml-1 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      Marka
                    </label>
                    <input
                      id="qa-brand"
                      name="brand"
                      type="text"
                      required
                      placeholder="Örn. BMW"
                      className="w-full rounded-xl border-0 bg-white py-3.5 px-5 text-on-surface outline-none ring-0 placeholder:text-slate-400 focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="qa-model"
                      className="ml-1 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      Model
                    </label>
                    <input
                      id="qa-model"
                      name="model"
                      type="text"
                      required
                      placeholder="Örn. 320i"
                      className="w-full rounded-xl border-0 bg-white py-3.5 px-5 text-on-surface outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div className="space-y-2 sm:col-span-1">
                    <label
                      htmlFor="qa-year"
                      className="ml-1 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      Yıl
                    </label>
                    <input
                      id="qa-year"
                      name="year"
                      type="number"
                      inputMode="numeric"
                      min={1990}
                      max={2030}
                      required
                      placeholder="2020"
                      className="w-full rounded-xl border-0 bg-white py-3.5 px-5 text-on-surface outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-1">
                    <label
                      htmlFor="qa-km"
                      className="ml-1 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      KM
                    </label>
                    <input
                      id="qa-km"
                      name="km"
                      type="text"
                      inputMode="numeric"
                      required
                      placeholder="120.000"
                      className="w-full rounded-xl border-0 bg-white py-3.5 px-5 text-on-surface outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-1">
                    <label
                      htmlFor="qa-city"
                      className="ml-1 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      Şehir
                    </label>
                    <input
                      id="qa-city"
                      name="city"
                      type="text"
                      required
                      placeholder="İstanbul"
                      className="w-full rounded-xl border-0 bg-white py-3.5 px-5 text-on-surface outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="qa-damage"
                    className="ml-1 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    Hasar detayı
                  </label>
                  <div className="relative">
                    <select
                      id="qa-damage"
                      name="damage"
                      required
                      defaultValue=""
                      className="w-full cursor-pointer appearance-none rounded-xl border-0 bg-white py-3.5 pl-5 pr-12 text-on-surface outline-none focus:ring-2 focus:ring-accent"
                    >
                      {damageOptions.map((o) => (
                        <option
                          key={o.value || "empty"}
                          value={o.value}
                          disabled={o.value === ""}
                        >
                          {o.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                      aria-hidden
                    />
                  </div>
                </div>

                <div className="h-px w-full bg-white/20" aria-hidden />

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="qa-name"
                      className="ml-1 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      Ad soyad
                    </label>
                    <input
                      id="qa-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Adınız Soyadınız"
                      className="w-full rounded-xl border-0 bg-white py-3.5 px-5 text-on-surface outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="qa-phone"
                      className="ml-1 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      Telefon
                    </label>
                    <input
                      id="qa-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="+90 5xx xxx xx xx"
                      className="w-full rounded-xl border-0 bg-white py-3.5 px-5 text-on-surface outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="qa-email"
                    className="ml-1 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    E-posta
                  </label>
                  <input
                    id="qa-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="ornek@email.com"
                    className="w-full rounded-xl border-0 bg-white py-3.5 px-5 text-on-surface outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-4 pt-2">
                  <label className="flex cursor-pointer gap-3 rounded-lg bg-white/10 p-3 md:p-4">
                    <input
                      type="checkbox"
                      name="kvkk"
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/40 text-accent focus:ring-white"
                    />
                    <span className="text-xs leading-relaxed text-white/95">
                      <Link
                        href="/kvkk"
                        className="font-semibold underline underline-offset-2 hover:text-white"
                      >
                        KVKK Aydınlatma Metni
                      </Link>
                      ’ni okudum ve kabul ediyorum.
                    </span>
                  </label>
                  <label className="flex cursor-pointer gap-3 rounded-lg bg-white/10 p-3 md:p-4">
                    <input
                      type="checkbox"
                      name="commercial"
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/40 text-accent focus:ring-white"
                    />
                    <span className="text-xs leading-relaxed text-white/95">
                      Ticari elektronik ileti gönderilmesine onay veriyorum.
                    </span>
                  </label>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={pending || !unrepairedOk}
                    className="flex w-full min-h-14 items-center justify-center gap-2 rounded-xl bg-accent py-4 text-lg font-extrabold tracking-tight text-white shadow-xl transition-all hover:bg-[#1a4378] active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {pending ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                        Gönderiliyor…
                      </>
                    ) : (
                      "Hemen teklif al"
                    )}
                  </button>
                  <p className="mt-4 text-center text-[11px] leading-relaxed text-white/70">
                    Göndererek gizlilik koşullarımızı kabul etmiş olursunuz.
                    Ekibimiz en geç 1 iş günü içinde dönüş yapar.
                  </p>
                </div>
              </fieldset>
            </form>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 text-on-surface-variant opacity-80 md:gap-10">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4" aria-hidden />
          <span className="text-[10px] font-bold uppercase tracking-widest">
            SSL ile şifreli
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4" aria-hidden />
          <span className="text-[10px] font-bold uppercase tracking-widest">
            Veriler korunur
          </span>
        </div>
      </div>
    </div>
  );
}
