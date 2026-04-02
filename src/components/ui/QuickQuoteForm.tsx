"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { FormEvent } from "react";
import { useState } from "react";

export type QuickQuotePayload = {
  fullName: string;
  phone: string;
  brand: string;
  model: string;
  city: string;
  year: string;
  damage: string;
  unrepairedConfirmed: boolean;
  kvkkAccepted: boolean;
};

export type QuickQuoteFormProps = {
  className?: string;
  title?: string;
  subtitle?: string;
  years?: string[];
  damageOptions?: { value: string; label: string }[];
  onSubmit?: (data: QuickQuotePayload) => void | Promise<void>;
};

const defaultYears = ["2024", "2023", "2022", "2021", "2020"];

const defaultDamageOptions = [
  { value: "light", label: "Az Hasarlı" },
  { value: "medium", label: "Orta Hasarlı" },
  { value: "heavy", label: "Ağır Hasarlı" },
];

export function QuickQuoteForm({
  className = "",
  title = "Hızlı Teklif Al",
  subtitle = "1 saat içinde fiyat teklifiniz cebinizde",
  years = defaultYears,
  damageOptions = defaultDamageOptions,
  onSubmit,
}: QuickQuoteFormProps) {
  const [unrepairedOk, setUnrepairedOk] = useState(false);
  const [kvkkOk, setKvkkOk] = useState(false);
  const canSubmit = unrepairedOk && kvkkOk;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload: QuickQuotePayload = {
      fullName: String(fd.get("fullName") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      brand: String(fd.get("brand") ?? ""),
      model: String(fd.get("model") ?? ""),
      city: String(fd.get("city") ?? ""),
      year: String(fd.get("year") ?? ""),
      damage: String(fd.get("damage") ?? ""),
      unrepairedConfirmed: unrepairedOk,
      kvkkAccepted: kvkkOk,
    };
    await onSubmit?.(payload);
  }

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-3 text-sm text-on-surface shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/20 sm:text-base";

  const labelClass =
    "block text-[10px] font-bold uppercase tracking-wider text-slate-600 sm:text-xs";

  return (
    <div
      className={`rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:p-5 ${className}`}
    >
      <div className="mb-4">
        <h3 className="text-xl font-bold tracking-tight text-on-surface sm:text-2xl md:text-3xl">
          {title}
        </h3>
        <p className="mt-1 text-xs font-medium text-on-surface-variant sm:text-sm">
          {subtitle}
        </p>
      </div>

      <form className="grid grid-cols-1 gap-3 gap-y-3 md:grid-cols-2" onSubmit={handleSubmit}>
        <div className="rounded-lg border border-red-200/90 bg-red-50 px-3 py-2.5 md:col-span-2">
          <p className="text-center text-[11px] font-bold leading-snug text-red-800 sm:text-left sm:text-xs md:text-sm">
            Sadece Kaza Sonrası{" "}
            <span className="text-accent">ONARILMAMIŞ</span> Araç Alımı
            Yapılmaktadır.
          </p>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-2 md:col-span-2">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-accent focus:ring-accent"
            checked={unrepairedOk}
            onChange={(e) => setUnrepairedOk(e.target.checked)}
          />
          <span className="text-[11px] font-semibold leading-snug text-slate-800 sm:text-xs">
            Aracım kaza sonrası onarılmamıştır.
          </span>
        </label>

        <div className="space-y-1">
          <label htmlFor="qq-brand" className={labelClass}>
            Marka
          </label>
          <input
            id="qq-brand"
            name="brand"
            type="text"
            placeholder="Örn. BMW"
            className={inputClass}
            required
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="qq-model" className={labelClass}>
            Model
          </label>
          <input
            id="qq-model"
            name="model"
            type="text"
            placeholder="Örn. 320i"
            className={inputClass}
            required
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="qq-city" className={labelClass}>
            Şehir
          </label>
          <input
            id="qq-city"
            name="city"
            type="text"
            placeholder="İstanbul"
            className={inputClass}
            required
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="qq-phone" className={labelClass}>
            Telefon
          </label>
          <input
            id="qq-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="05xx xxx xx xx"
            className={inputClass}
            required
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="qq-fullName" className={labelClass}>
            Ad Soyad
          </label>
          <input
            id="qq-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Adınız Soyadınız"
            className={inputClass}
            required
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="qq-year" className={labelClass}>
            Model Yılı
          </label>
          <div className="relative">
            <select
              id="qq-year"
              name="year"
              className={`${inputClass} cursor-pointer appearance-none pr-9`}
              defaultValue={years[0]}
              required
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
          </div>
        </div>

        <div className="space-y-1 md:col-span-2">
          <label htmlFor="qq-damage" className={labelClass}>
            Hasar Durumu
          </label>
          <div className="relative">
            <select
              id="qq-damage"
              name="damage"
              className={`${inputClass} cursor-pointer appearance-none pr-9`}
              defaultValue={damageOptions[0]?.value}
              required
            >
              {damageOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-2 md:col-span-2">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-accent focus:ring-accent"
            checked={kvkkOk}
            onChange={(e) => setKvkkOk(e.target.checked)}
          />
          <span className="text-[11px] font-semibold leading-snug text-slate-800 sm:text-xs">
            <Link
              href="/kvkk"
              className="text-secondary font-bold underline-offset-2 hover:underline"
            >
              KVKK ve Aydınlatma Metni
            </Link>
            ’ni kabul ediyorum.
          </span>
        </label>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-1 flex min-h-11 w-full items-center justify-center rounded-xl bg-accent py-2.5 text-sm font-bold tracking-tight text-white shadow-md transition-all hover:bg-[#1a4378] hover:shadow-lg active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 md:col-span-2 md:py-3 md:text-base"
        >
          Teklif Al
        </button>

        <p className="text-center text-[10px] italic text-slate-500 md:col-span-2 sm:text-xs">
          Bilgileriniz 256-bit SSL ile korunmaktadır.
        </p>
      </form>
    </div>
  );
}
