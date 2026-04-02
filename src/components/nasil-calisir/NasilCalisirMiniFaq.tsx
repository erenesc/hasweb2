"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const items = [
  {
    id: "1",
    question: "Vekâletle satış yapabilir miyim?",
    answer:
      "Evet. Noter huzurunda veya vekâletname ile temsilci üzerinden satış mümkündür. Gerekli evrak listesi süreç öncesi tarafınıza iletilir.",
  },
  {
    id: "2",
    question: "Hangi illerden araç alıyorsunuz?",
    answer:
      "Türkiye genelinde geniş bir operasyon ağımız bulunur. Bulunduğunuz il ve ilçe için çekici ve ekspertiz planı iletişim kanallarımızdan teyit edilir.",
  },
  {
    id: "3",
    question: "Teklif sonrası vazgeçebilir miyim?",
    answer:
      "Evet. Teklif bilgilendirme amaçlıdır; sözleşme imzalanana kadar herhangi bir yükümlülük doğmaz.",
  },
] as const;

export function NasilCalisirMiniFaq() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="border-t border-outline-variant/20 bg-surface-alt/40 py-14 md:py-16">
      <div className="container">
        <h2 className="mb-8 text-center text-xl font-bold tracking-tight text-on-surface md:text-2xl">
          Süreç hakkında kısa sorular
        </h2>
        <div className="mx-auto max-w-3xl space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenId((p) => (p === item.id ? null : item.id))
                  }
                  className="flex w-full items-start justify-between gap-4 p-4 text-left md:p-5"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`font-semibold leading-snug md:text-lg ${
                      isOpen ? "text-primary" : "text-on-surface"
                    }`}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`mt-0.5 h-5 w-5 shrink-0 text-secondary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="border-t border-slate-100 px-4 pb-4 pt-3 text-sm leading-relaxed text-on-surface-variant md:px-5 md:pb-5 md:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
