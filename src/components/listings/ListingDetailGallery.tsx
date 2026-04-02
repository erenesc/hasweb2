"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type ListingDetailGalleryProps = {
  images: string[];
  alt: string;
  priority?: boolean;
};

const MAIN_SIZES = "(max-width: 1024px) 100vw, 66vw";
const LB_SIZES = "100vw";
const THUMB_SIZES = "120px";

function cn(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function ListingDetailGallery({
  images,
  alt,
  priority = false,
}: ListingDetailGalleryProps) {
  const safe = images.length > 0 ? images : ["/logo.png"];
  const count = safe.length;
  const baseId = useId();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: count > 1,
    watchDrag: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!emblaApi) return;
    const mq = window.matchMedia("(max-width: 1023px)");
    const apply = () => {
      emblaApi.reInit({
        loop: count > 1,
        watchDrag: mq.matches && count > 1,
      });
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [emblaApi, count]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    if (count <= 1) return;
    emblaApi?.scrollPrev();
  }, [emblaApi, count]);

  const scrollNext = useCallback(() => {
    if (count <= 1) return;
    emblaApi?.scrollNext();
  }, [emblaApi, count]);

  const scrollTo = useCallback(
    (i: number) => {
      emblaApi?.scrollTo(i);
    },
    [emblaApi],
  );

  const syncMainFromLightbox = useCallback(
    (i: number) => {
      setSelectedIndex(i);
      emblaApi?.scrollTo(i, true);
    },
    [emblaApi],
  );

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const fn = () => setIsMobile(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  const openLightbox = useCallback(() => setLightboxOpen(true), []);
  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  const gridCols =
    count <= 4 ? "lg:grid-cols-4" : count <= 6 ? "lg:grid-cols-6" : "lg:grid-cols-8";

  return (
    <div className="space-y-0">
      <div
        className={cn(
          "group relative overflow-hidden rounded-xl bg-surface-alt ring-1 ring-outline-variant/15",
          "max-lg:cursor-default lg:cursor-zoom-in",
        )}
        onClick={(e) => {
          if (!isMobile) {
            const t = e.target as HTMLElement;
            if (t.closest("button")) return;
            openLightbox();
          }
        }}
        role="presentation"
      >
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {safe.map((src, i) => (
              <div
                className="min-w-0 shrink-0 grow-0 basis-full"
                key={`${src}-${i}`}
              >
                <div className="relative aspect-video w-full">
                  <Image
                    src={src}
                    alt={`${alt} — görsel ${i + 1} / ${count}`}
                    fill
                    priority={priority && i === 0}
                    className="object-cover transition-opacity duration-300 ease-out"
                    sizes={MAIN_SIZES}
                    quality={i === 0 ? 80 : 75}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {count > 1 ? (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 items-center justify-start bg-linear-to-r from-black/25 to-transparent opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 lg:flex">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollPrev();
                }}
                className="pointer-events-auto ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white shadow-lg backdrop-blur-[2px] transition-colors hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label="Önceki görsel"
              >
                <ChevronLeft className="h-6 w-6" strokeWidth={2.2} />
              </button>
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 items-center justify-end bg-linear-to-l from-black/25 to-transparent opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 lg:flex">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollNext();
                }}
                className="pointer-events-auto mr-2 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white shadow-lg backdrop-blur-[2px] transition-colors hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label="Sonraki görsel"
              >
                <ChevronRight className="h-6 w-6" strokeWidth={2.2} />
              </button>
            </div>
          </>
        ) : null}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openLightbox();
          }}
          className="absolute bottom-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white shadow-md backdrop-blur-sm transition-colors hover:bg-black/65 lg:hidden"
          aria-label="Tam ekran galeri"
        >
          <Maximize2 className="h-5 w-5" />
        </button>
      </div>

      <div
        className="flex justify-center gap-2 py-4 lg:hidden"
        role="tablist"
        aria-label="Galeri sırası"
      >
        {safe.map((_, i) => (
          <button
            key={`dot-${baseId}-${i}`}
            type="button"
            role="tab"
            aria-selected={selectedIndex === i}
            aria-label={`Görsel ${i + 1}`}
            onClick={() => scrollTo(i)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              selectedIndex === i
                ? "w-6 bg-primary shadow-sm shadow-primary/30"
                : "w-2 bg-black/25 hover:bg-black/40",
            )}
          />
        ))}
      </div>

      <div
        className={cn(
          "mt-2 hidden gap-2",
          gridCols,
          "lg:grid",
        )}
      >
        {safe.map((src, i) => (
          <button
            key={`thumb-${src}-${i}`}
            type="button"
            onClick={() => scrollTo(i)}
            className={cn(
              "relative aspect-4/3 w-full overflow-hidden rounded-lg transition-all duration-200",
              selectedIndex === i
                ? "ring-4 ring-primary ring-offset-2 ring-offset-white shadow-md shadow-primary/25"
                : "ring-1 ring-outline-variant/30 opacity-85 hover:opacity-100",
            )}
            aria-label={`Küçük görsel ${i + 1}`}
            aria-current={selectedIndex === i ? "true" : undefined}
          >
            <Image
              src={src}
              alt=""
              fill
              className="object-cover"
              sizes={THUMB_SIZES}
              quality={60}
            />
          </button>
        ))}
      </div>

      {mounted && lightboxOpen ? (
        createPortal(
          <GalleryLightbox
            images={safe}
            alt={alt}
            initialIndex={selectedIndex}
            onClose={closeLightbox}
            onNavigate={syncMainFromLightbox}
          />,
          document.body,
        )
      ) : null}
    </div>
  );
}

type GalleryLightboxProps = {
  images: string[];
  alt: string;
  initialIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

function GalleryLightbox({
  images,
  alt,
  initialIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const count = images.length;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: count > 1,
    startIndex: initialIndex,
    align: "center",
  });
  const [lightboxIndex, setLightboxIndex] = useState(initialIndex);
  const openAtIndexRef = useRef(initialIndex);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.scrollTo(openAtIndexRef.current, true);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      const i = emblaApi.selectedScrollSnap();
      setLightboxIndex(i);
      onNavigate(i);
    };
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onNavigate]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && count > 1) emblaApi?.scrollPrev();
      if (e.key === "ArrowRight" && count > 1) emblaApi?.scrollNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, emblaApi, count]);

  const lbPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const lbNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div
      className="fixed inset-0 z-200 flex flex-col bg-black/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Tam ekran galeri"
    >
      <div className="flex items-center justify-end gap-2 px-4 py-4 sm:px-6">
        <button
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Kapat"
        >
          <X className="h-6 w-6" strokeWidth={2.2} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col px-2 pb-6 sm:px-6">
        <div className="relative flex min-h-0 flex-1 items-center">
          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={lbPrev}
                className="absolute left-1 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white shadow-lg transition-colors hover:bg-black/70 sm:left-4"
                aria-label="Önceki görsel"
              >
                <ChevronLeft className="h-7 w-7" strokeWidth={2.2} />
              </button>
              <button
                type="button"
                onClick={lbNext}
                className="absolute right-1 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white shadow-lg transition-colors hover:bg-black/70 sm:right-4"
                aria-label="Sonraki görsel"
              >
                <ChevronRight className="h-7 w-7" strokeWidth={2.2} />
              </button>
            </>
          ) : null}

          <div className="h-full w-full overflow-hidden px-10 sm:px-16" ref={emblaRef}>
            <div className="flex h-full touch-pan-y">
              {images.map((src, i) => (
                <div
                  className="min-w-0 shrink-0 grow-0 basis-full"
                  key={`lb-${src}-${i}`}
                >
                  <div className="relative mx-auto flex h-[min(78vh,900px)] w-full max-w-6xl items-center justify-center px-2">
                    <div className="relative h-full w-full">
                      <Image
                        src={src}
                        alt={`${alt} — tam ekran ${i + 1} / ${count}`}
                        fill
                        className="object-contain"
                        sizes={LB_SIZES}
                        quality={90}
                        priority
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {count > 1 ? (
          <div className="mt-4 flex justify-center gap-2">
            {images.map((_, i) => (
              <span
                key={`lb-dot-${i}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  lightboxIndex === i
                    ? "w-8 bg-secondary"
                    : "w-1.5 bg-white/35",
                )}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
