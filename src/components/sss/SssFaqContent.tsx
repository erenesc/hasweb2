"use client";

import Link from "next/link";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { SSS_FAQ_CATEGORIES } from "@/data/sssFaq";

const WHATSAPP_HREF =
  "https://wa.me/905551234567?text=Merhaba%2C%20S.S.S.%20sayfas%C4%B1ndan%20yaz%C4%B1yorum%3B%20bir%20sorum%20var.";

export function SssFaqContent() {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <>
      <div className="bg-white">
        <div className="container py-16">
          <div className="mx-auto max-w-4xl space-y-14">
            {SSS_FAQ_CATEGORIES.map((category) => (
              <section
                key={category.id}
                aria-labelledby={`sss-cat-${category.id}`}
              >
                <h2
                  id={`sss-cat-${category.id}`}
                  className="mb-6 text-2xl font-bold tracking-tight text-on-surface"
                >
                  {category.title}
                </h2>
                <div className="space-y-3">
                  {category.items.map((item) => {
                    const isOpen = openId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
                      >
                        <button
                          type="button"
                          onClick={() => toggle(item.id)}
                          className="flex w-full items-start justify-between gap-4 p-5 text-left md:p-6"
                          aria-expanded={isOpen}
                          aria-controls={`sss-panel-${item.id}`}
                          id={`sss-trigger-${item.id}`}
                        >
                          <span
                            className={`font-bold text-lg leading-snug transition-colors duration-300 ${
                              isOpen ? "text-primary" : "text-on-surface"
                            }`}
                          >
                            {item.question}
                          </span>
                          <span
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${
                              isOpen
                                ? "border-primary/40 bg-primary/10 text-primary"
                                : "border-slate-200 bg-slate-50 text-secondary"
                            }`}
                            aria-hidden
                          >
                            {isOpen ? (
                              <Minus className="h-5 w-5" strokeWidth={2.25} />
                            ) : (
                              <Plus className="h-5 w-5" strokeWidth={2.25} />
                            )}
                          </span>
                        </button>
                        <div
                          id={`sss-panel-${item.id}`}
                          role="region"
                          aria-labelledby={`sss-trigger-${item.id}`}
                          className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                          }`}
                        >
                          <div className="min-h-0 overflow-hidden">
                            <p className="border-t border-slate-200 px-5 pb-5 pt-4 text-sm leading-relaxed text-on-surface-variant md:px-6 md:pb-6 md:text-base">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-outline-variant/15 bg-surface-alt/60 py-16 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-4xl rounded-2xl border border-outline-variant/20 bg-white p-8 shadow-xl shadow-black/5 md:p-10">
            <h2 className="text-center text-xl font-bold tracking-tight text-on-surface md:text-2xl">
              Aradığınızı bulamadınız mı?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-base leading-relaxed text-on-surface-variant md:text-lg">
              Aradığınız sorunun cevabını bulamadınız mı? Bize doğrudan ulaşın.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-primary px-8 text-base font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                WhatsApp ile Yazın
              </a>
              <Link
                href="/iletisim"
                className="inline-flex min-h-13 items-center justify-center rounded-xl border-2 border-secondary bg-white px-8 text-base font-bold text-secondary transition-colors hover:bg-secondary/5"
              >
                İletişim Sayfasına Git
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
