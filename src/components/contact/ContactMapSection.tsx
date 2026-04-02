import Link from "next/link";
import { MapPin } from "lucide-react";

const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=Maslak%2C+34485+Sarıyer%2Fİstanbul&output=embed&hl=tr&z=14";

const DIRECTIONS_HREF =
  "https://www.google.com/maps/dir/?api=1&destination=Maslak,+34485+Sarıyer,+İstanbul";

export function ContactMapSection() {
  return (
    <section
      className="relative mt-12 overflow-hidden rounded-2xl bg-slate-200 shadow-inner ring-1 ring-black/5"
      aria-label="Konum haritası"
    >
      <div className="relative aspect-21/10 min-h-[320px] w-full md:min-h-[420px] lg:min-h-[500px]">
        <iframe
          title="Digital Atelier konumu — Maslak, İstanbul"
          src={MAP_EMBED_SRC}
          className="absolute inset-0 h-full w-full border-0 grayscale transition-[filter] duration-700 hover:grayscale-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div
          className="pointer-events-none absolute inset-0 z-1 shadow-[inset_0_0_80px_rgba(0,0,0,0.06)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-1 bg-accent/10 mix-blend-multiply"
          aria-hidden
        />

        <div className="pointer-events-none absolute inset-0 z-2 flex items-center justify-center p-4">
          <div className="pointer-events-auto flex max-w-sm items-center gap-4 rounded-2xl border border-outline-variant/20 bg-white p-5 shadow-2xl">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <MapPin className="h-6 w-6" aria-hidden />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight text-on-surface">
                Digital Atelier
              </h3>
              <p className="mt-1 text-xs leading-snug text-on-surface-variant">
                Otostad Plaza No: 45, Kat: 12
                <br />
                Maslak, 34485 Sarıyer / İstanbul
              </p>
              <Link
                href={DIRECTIONS_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs font-bold text-accent underline-offset-2 hover:underline"
              >
                Yol tarifi al
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
