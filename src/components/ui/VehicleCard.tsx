import { Calendar, Gauge } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export type VehicleDamageLevel = "light" | "medium" | "heavy";

const damageBadge: Record<
  VehicleDamageLevel,
  { label: string; className: string }
> = {
  light: {
    label: "Az Hasarlı",
    className: "bg-primary text-primary-foreground",
  },
  medium: {
    label: "Orta Hasarlı",
    className: "bg-secondary text-secondary-foreground",
  },
  heavy: {
    label: "Ağır Hasarlı",
    className: "bg-red-600 text-white",
  },
};

export type VehicleCardProps = {
  brand: string;
  /** Model / varyant (örn. 320i Sedan M Sport) */
  model: string;
  modelYear: string;
  km: string;
  price: string;
  location: string;
  imageUrl: string;
  imageAlt?: string;
  damageLevel: VehicleDamageLevel;
  /** Satıldı: görsel karartılır, SATILDI bandı gösterilir */
  sold?: boolean;
  href?: string;
  className?: string;
};

const cardClass =
  "group block overflow-hidden rounded-2xl bg-white shadow-sm outline-none transition-all duration-300 ease-out " +
  "hover:-translate-y-2 hover:shadow-lg " +
  "motion-reduce:translate-y-0 motion-reduce:transition-none";

export function VehicleCard({
  brand,
  model,
  modelYear,
  km,
  price,
  location,
  imageUrl,
  imageAlt,
  damageLevel,
  sold = false,
  href,
  className = "",
}: VehicleCardProps) {
  const badge = damageBadge[damageLevel];
  const alt = imageAlt ?? `${brand} ${model}${sold ? " (satıldı)" : ""}`;

  const inner = (
    <>
      <div className="relative h-48 w-full overflow-hidden sm:h-52">
        <Image
          src={imageUrl}
          alt={alt}
          fill
          className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
            sold ? "opacity-60 grayscale" : ""
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized
        />
        {sold ? (
          <>
            <div
              className="absolute inset-0 z-[1] bg-on-surface/35"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-[3] -translate-x-1/2 -translate-y-1/2 -rotate-12 select-none"
              aria-hidden
            >
              <span className="inline-block rounded-md border-2 border-white/40 bg-red-600/88 px-6 py-2 text-lg font-black uppercase tracking-[0.35em] text-white shadow-lg backdrop-blur-[2px] sm:px-8 sm:text-xl sm:tracking-[0.4em]">
                SATILDI
              </span>
            </div>
          </>
        ) : null}
        <span
          className={`absolute left-3 top-3 z-[2] rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider sm:left-4 sm:top-4 ${badge.className}`}
        >
          {badge.label}
        </span>
      </div>
      <div className="flex flex-col gap-3 p-5 sm:p-6">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-outline">
            {brand}
          </p>
          <h4 className="text-lg font-bold leading-snug text-on-surface sm:text-xl">
            {model}
          </h4>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-on-surface-variant">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-[1.125rem] w-[1.125rem] shrink-0 text-accent" aria-hidden />
            <span className="font-medium">{modelYear}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Gauge className="h-[1.125rem] w-[1.125rem] shrink-0 text-accent" aria-hidden />
            <span className="font-medium">{km}</span>
          </span>
        </div>
        <div className="mt-1 flex items-start justify-between gap-4 border-t border-outline-variant/20 pt-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wide text-outline">
              Fiyat
            </p>
            <p className="text-lg font-extrabold text-primary sm:text-xl">{price}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black uppercase tracking-wide text-outline">
              Konum
            </p>
            <p className="text-sm font-bold text-accent">{location}</p>
          </div>
        </div>
      </div>
    </>
  );

  const merged = `${cardClass} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={merged}>
        {inner}
      </Link>
    );
  }

  return <article className={merged}>{inner}</article>;
}
