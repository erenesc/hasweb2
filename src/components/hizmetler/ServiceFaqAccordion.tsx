"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { ServiceFaqItem } from "@/data/servicesDetail";

export type ServiceFaqAccordionProps = {
  items: ServiceFaqItem[];
  heading: string;
};

export function ServiceFaqAccordion({
  items,
  heading,
}: ServiceFaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section className="border-t border-outline-variant/20 bg-surface-alt/50 py-16 md:py-20">
      <div className="container">
        <h2 className="mb-10 text-center text-2xl font-bold tracking-tight text-on-surface md:text-3xl">
          {heading}
        </h2>
        <div className="mx-auto max-w-3xl space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-outline-variant/20 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenId((prev) => (prev === item.id ? null : item.id))
                  }
                  className="flex w-full items-start justify-between gap-4 p-5 text-left md:p-6"
                  aria-expanded={isOpen}
                  aria-controls={`svc-faq-${item.id}`}
                >
                  <span className="font-bold text-lg leading-snug text-on-surface">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`mt-0.5 h-6 w-6 shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={2}
                    aria-hidden
                  />
                </button>
                <div
                  id={`svc-faq-${item.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="border-t border-outline-variant/15 px-5 pb-5 pt-4 text-base leading-relaxed text-on-surface-variant md:px-6 md:pb-6">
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
