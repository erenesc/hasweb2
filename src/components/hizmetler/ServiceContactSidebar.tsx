"use client";

import type { FormEvent } from "react";
import { MessageCircle, Phone } from "lucide-react";
import {
  SERVICE_CONTACT_DISPLAY,
  SERVICE_CONTACT_TEL,
  SERVICE_WHATSAPP_URL,
} from "@/data/servicesDetail";

const inputClass =
  "w-full rounded-xl border border-outline-variant/25 bg-surface-alt px-3 py-2.5 text-sm text-on-surface outline-none ring-1 ring-inset ring-outline-variant/10 placeholder:text-on-surface/40 focus:border-secondary focus:ring-2 focus:ring-secondary/25";

export type ServiceContactSidebarProps = {
  serviceTitle: string;
};

export function ServiceContactSidebar({ serviceTitle }: ServiceContactSidebarProps) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  const wa = `${SERVICE_WHATSAPP_URL}?text=${encodeURIComponent(
    `Merhaba, "${serviceTitle}" hizmeti hakkında bilgi almak istiyorum.`,
  )}`;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-outline-variant/20 bg-white p-6 shadow-lg ring-1 ring-outline-variant/10">
        <h2 className="text-lg font-bold tracking-tight text-on-surface">
          Bu Hizmet İçin Bilgi Alın
        </h2>
        <p className="mt-2 text-sm text-on-surface-variant">
          Uzman ekibimiz kısa sürede size dönüş yapsın.
        </p>
        <a
          href={`tel:${SERVICE_CONTACT_TEL}`}
          className="mt-5 flex items-center gap-3 rounded-xl bg-secondary/10 px-4 py-3 text-secondary transition-colors hover:bg-secondary/15"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <Phone className="h-5 w-5" aria-hidden />
          </span>
          <span>
            <span className="block text-xs font-bold uppercase tracking-wider text-outline">
              Telefon
            </span>
            <span className="font-bold">{SERVICE_CONTACT_DISPLAY}</span>
          </span>
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 transition-colors hover:bg-primary/90"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          WhatsApp Destek
        </a>
        <form className="mt-6 space-y-3" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="svc-name" className="sr-only">
              Ad Soyad
            </label>
            <input
              id="svc-name"
              name="name"
              type="text"
              required
              placeholder="Ad Soyad"
              autoComplete="name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="svc-phone" className="sr-only">
              Telefon
            </label>
            <input
              id="svc-phone"
              name="phone"
              type="tel"
              required
              placeholder="Telefon"
              autoComplete="tel"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="svc-msg" className="sr-only">
              Mesaj
            </label>
            <textarea
              id="svc-msg"
              name="message"
              rows={3}
              placeholder="Kısa mesajınız"
              className={`${inputClass} resize-y min-h-20`}
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-secondary py-3 text-sm font-bold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90"
          >
            Gönder
          </button>
        </form>
      </div>
    </div>
  );
}
