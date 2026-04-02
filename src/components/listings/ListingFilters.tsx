"use client";

import { useEffect, useId, useState } from "react";
import { Filter, X } from "lucide-react";

const brands = [
  "Tümü",
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Volkswagen",
  "Toyota",
  "Ford",
  "Renault",
  "Peugeot",
  "Volvo",
] as const;

const cities = [
  "Tümü",
  "İstanbul",
  "Ankara",
  "İzmir",
  "Bursa",
  "Antalya",
  "Kocaeli",
] as const;

type Suffix = "sidebar" | "drawer";

function FilterFields({ suffix }: { suffix: Suffix }) {
  const s = `-${suffix}`;
  return (
    <div className="flex flex-col gap-6">
      <div>
        <label
          htmlFor={`brand${s}`}
          className="mb-2 block text-sm font-bold text-on-surface"
        >
          Marka
        </label>
        <select
          id={`brand${s}`}
          name={`brand${s}`}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-on-surface outline-none transition-shadow focus:border-primary focus:ring-2 focus:ring-primary/20"
          defaultValue="Tümü"
        >
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label
          htmlFor={`model${s}`}
          className="mb-2 block text-sm font-bold text-on-surface"
        >
          Model
        </label>
        <input
          id={`model${s}`}
          name={`model${s}`}
          type="text"
          placeholder="Örn. A4 Avant"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-on-surface placeholder:text-outline outline-none transition-shadow focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-bold text-on-surface">Yıl aralığı</p>
        <div className="flex gap-3">
          <div className="flex-1">
            <label htmlFor={`year-min${s}`} className="sr-only">
              Minimum yıl
            </label>
            <select
              id={`year-min${s}`}
              name={`yearMin${s}`}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              defaultValue="2015"
            >
              {Array.from({ length: 22 }, (_, i) => 2005 + i).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <span className="self-center text-outline">—</span>
          <div className="flex-1">
            <label htmlFor={`year-max${s}`} className="sr-only">
              Maksimum yıl
            </label>
            <select
              id={`year-max${s}`}
              name={`yearMax${s}`}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              defaultValue="2025"
            >
              {Array.from({ length: 22 }, (_, i) => 2005 + i).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-bold text-on-surface">Fiyat aralığı (₺)</p>
        <div className="flex gap-3">
          <div className="flex-1">
            <label htmlFor={`price-min${s}`} className="sr-only">
              Minimum fiyat
            </label>
            <input
              id={`price-min${s}`}
              name={`priceMin${s}`}
              type="number"
              placeholder="Min"
              min={0}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <span className="self-center text-outline">—</span>
          <div className="flex-1">
            <label htmlFor={`price-max${s}`} className="sr-only">
              Maksimum fiyat
            </label>
            <input
              id={`price-max${s}`}
              name={`priceMax${s}`}
              type="number"
              placeholder="Max"
              min={0}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-bold text-on-surface">
          Hasar durumu
        </legend>
        <div className="flex flex-col gap-3">
          {(
            [
              { id: `dmg-light${s}`, label: "Az hasarlı" },
              { id: `dmg-med${s}`, label: "Orta hasarlı" },
              { id: `dmg-heavy${s}`, label: "Ağır hasarlı" },
            ] as const
          ).map((item) => (
            <label
              key={item.id}
              htmlFor={item.id}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-on-surface transition-colors hover:border-primary/40 has-checked:border-primary has-checked:bg-primary/5"
            >
              <input
                id={item.id}
                name={`damage${s}`}
                type="checkbox"
                value={item.label}
                className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label
          htmlFor={`city${s}`}
          className="mb-2 block text-sm font-bold text-on-surface"
        >
          Şehir
        </label>
        <select
          id={`city${s}`}
          name={`city${s}`}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          defaultValue="Tümü"
        >
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

/** Masaüstü: sol panel (sticky) */
export function ListingFiltersDesktop() {
  return (
    <div className="sticky top-28 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-bold text-on-surface">Filtrele</h2>
      <form action="#" method="get">
        <FilterFields suffix="sidebar" />
        <button
          type="submit"
          className="mt-8 w-full rounded-xl bg-primary py-3.5 text-base font-bold text-primary-foreground transition hover:bg-primary/90"
        >
          Sonuçları Göster
        </button>
      </form>
    </div>
  );
}

/** Mobil: Filtrele butonu + yandan drawer */
export function ListingFiltersMobile() {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-base font-bold text-on-surface shadow-sm transition hover:border-primary/40 hover:bg-white"
      >
        <Filter className="h-5 w-5 text-primary" aria-hidden />
        Filtrele
      </button>

      {open ? (
        <div className="fixed inset-0 z-100" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-on-surface/50 backdrop-blur-[2px]"
            aria-label="Filtreleri kapat"
            onClick={() => setOpen(false)}
          />
          <div
            className="absolute inset-y-0 left-0 flex w-[min(100vw-2.5rem,22rem)] flex-col bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h2 id={titleId} className="text-lg font-bold text-on-surface">
                Filtrele
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-on-surface-variant hover:bg-slate-100"
                aria-label="Kapat"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6">
              <form
                action="#"
                method="get"
                onSubmit={(e) => {
                  e.preventDefault();
                  setOpen(false);
                }}
              >
                <FilterFields suffix="drawer" />
                <div className="mt-8 flex flex-col gap-3">
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-primary py-3.5 text-base font-bold text-primary-foreground"
                  >
                    Uygula
                  </button>
                  <button
                    type="button"
                    className="w-full rounded-xl border border-slate-200 py-3 text-base font-semibold text-on-surface hover:bg-slate-50"
                    onClick={() => setOpen(false)}
                  >
                    Vazgeç
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
