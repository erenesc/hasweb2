"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Heart, Share2 } from "lucide-react";

export type ListingActionPanelProps = {
  price: string;
  title: string;
  rows: { label: string; value: string }[];
  shareUrl: string;
  shareText: string;
  /** WhatsApp için ülke kodlu numara, örn. 905551234567 */
  whatsappPhone?: string;
  sold?: boolean;
};

const inputClass =
  "w-full rounded-xl border border-outline-variant/20 bg-surface-alt p-3 text-base text-on-surface shadow-inner ring-1 ring-inset ring-outline-variant/10 outline-none transition-all placeholder:text-on-surface/35 focus:border-accent focus:ring-2 focus:ring-accent/25";

export function ListingActionPanel({
  price,
  title,
  rows,
  shareUrl,
  shareText,
  whatsappPhone = "905551234567",
  sold = false,
}: ListingActionPanelProps) {
  const [fav, setFav] = useState(false);

  function handleOffer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  const wa = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
    `${shareText}\n${shareUrl}`,
  )}`;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-outline-variant/15 bg-white p-6 shadow-lg ring-1 ring-outline-variant/10">
        <p className="text-[10px] font-black uppercase tracking-widest text-outline">
          İlan fiyatı
        </p>
        <p className="mt-2 text-3xl font-bold text-primary">{price}</p>
        {sold ? (
          <p className="mt-2 text-sm font-semibold text-red-600">
            Bu ilan satılmıştır; benzer ilanlar aşağıda listelenmiştir.
          </p>
        ) : null}
        <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
          {title}
        </p>
      </div>

      <div className="rounded-2xl border border-outline-variant/15 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-accent">
          Araç künyesi
        </h3>
        <ul className="divide-y divide-outline-variant/25">
          {rows.map((r) => (
            <li
              key={r.label}
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <span className="text-sm font-medium text-outline">{r.label}</span>
              <span className="text-right text-sm font-bold text-on-surface">
                {r.value}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-outline-variant/15 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-bold tracking-tight text-on-surface">
          Bu Araç İçin Teklif Ver
        </h3>
        <form className="space-y-3" onSubmit={handleOffer}>
          <div className="space-y-1.5">
            <label
              htmlFor="offer-name"
              className="text-xs font-bold uppercase tracking-widest text-outline"
            >
              Ad Soyad
            </label>
            <input
              id="offer-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              disabled={sold}
              className={inputClass}
              placeholder="Adınız Soyadınız"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="offer-phone"
              className="text-xs font-bold uppercase tracking-widest text-outline"
            >
              Telefon
            </label>
            <input
              id="offer-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              disabled={sold}
              className={inputClass}
              placeholder="05xx xxx xx xx"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="offer-amount"
              className="text-xs font-bold uppercase tracking-widest text-outline"
            >
              Teklif tutarı (₺)
            </label>
            <input
              id="offer-amount"
              name="amount"
              type="text"
              inputMode="numeric"
              required
              disabled={sold}
              className={inputClass}
              placeholder="Örn: 1.150.000"
            />
          </div>
          <button
            type="submit"
            disabled={sold}
            className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Teklifi Gönder
          </button>
        </form>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent px-4 py-3 text-sm font-bold text-accent-foreground transition-colors hover:bg-accent/90"
        >
          <Share2 className="h-4 w-4 shrink-0" aria-hidden />
          WhatsApp ile paylaş
        </a>
        <button
          type="button"
          onClick={() => setFav((v) => !v)}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${
            fav
              ? "border-primary bg-primary/10 text-primary"
              : "border-outline-variant/30 bg-white text-on-surface hover:border-primary/40"
          }`}
          aria-pressed={fav}
        >
          <Heart
            className={`h-4 w-4 shrink-0 ${fav ? "fill-primary" : ""}`}
            aria-hidden
          />
          {fav ? "Favorilerde" : "Favorilere ekle"}
        </button>
      </div>
    </div>
  );
}
