"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqItems = [
  {
    id: "1",
    question: "Hasar tespiti için ücret ödüyor muyum?",
    answer:
      "Hayır, Digital Atelier'da ön ekspertiz ve hasar tespiti tamamen ücretsizdir. Teklif almanız sizi hiçbir yükümlülüğe sokmaz.",
  },
  {
    id: "2",
    question: "Ödeme ne zaman yapılıyor?",
    answer:
      "Satış ve devir işlemleri tamamlandıktan sonra, sözleşmede belirtilen süre içinde ödemeniz güvenli şekilde hesabınıza aktarılır. Süreç boyunca tarafınıza net tarih ve tutar bildirilir.",
  },
  {
    id: "3",
    question: "Ağır hasar kayıtlı araçları alıyor musunuz?",
    answer:
      "Evet. Hasar derecesi ve araç durumuna göre değerlendirme yapıyoruz; ağır hasar kayıtlı araçlar için de uygun koşullarda teklif sunabiliyoruz. Her araç ayrı ayrı incelenir.",
  },
  {
    id: "4",
    question: "Hangi şehirlerde hizmet veriyorsunuz?",
    answer:
      "Türkiye genelinde birçok ilde aktif olarak hizmet veriyoruz. Bulunduğunuz bölge için kesin bilgi ve operasyon detayları için iletişim kanallarımızdan bize ulaşabilirsiniz.",
  },
] as const;

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section className="bg-slate-50 py-20 text-on-surface">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#225295] md:text-sm">
            AKLINIZA TAKILANLAR
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left md:p-6"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-trigger-${item.id}`}
                >
                  <span className="font-bold text-lg text-on-surface leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`mt-0.5 h-6 w-6 shrink-0 text-primary transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    strokeWidth={2}
                    aria-hidden
                  />
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-600 md:px-6 md:pb-6 md:text-base">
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
