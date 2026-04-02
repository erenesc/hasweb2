import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { ChevronRight } from "lucide-react";
import { ListingActionPanel } from "@/components/listings/ListingActionPanel";
import { ListingDetailGallery } from "@/components/listings/ListingDetailGallery";
import { ListingExpertiseSection } from "@/components/listings/ListingExpertiseSection";
import { VehicleCard } from "@/components/ui/VehicleCard";
import {
  getListingBySlug,
  getSimilarListings,
  LISTING_VEHICLES,
} from "@/data/listingsMock";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return LISTING_VEHICLES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) {
    return { title: "İlan bulunamadı | Digital Atelier" };
  }
  const fullName = `${listing.modelYear} ${listing.brand} ${listing.model}`;
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const canonical = base ? `${base}/ilanlar/${slug}` : undefined;
  return {
    title: `${fullName} | İlan Detayı`,
    description: listing.description.slice(0, 155),
    ...(canonical ? { alternates: { canonical } } : {}),
  };
}

export default async function IlanDetayPage({ params }: PageProps) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) notFound();

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? "http";
  const origin = `${proto}://${host}`;
  const shareUrl = `${origin}/ilanlar/${listing.slug}`;

  const similar = getSimilarListings(listing.id, 4);
  /** H1 ve breadcrumb: yıl + marka + model */
  const vehicleFullName = `${listing.modelYear} ${listing.brand} ${listing.model}`;
  const titleShort = `${listing.brand} ${listing.model}`;
  const bannerImageSrc = listing.imageUrl;

  const panelProps = {
    price: listing.price,
    title: titleShort,
    rows: [
      { label: "Marka", value: listing.brand },
      { label: "Model", value: listing.model },
      { label: "Yıl", value: listing.modelYear },
      { label: "Kilometre", value: listing.km },
      { label: "Yakıt", value: listing.fuel },
      { label: "Vites", value: listing.transmission },
      { label: "Şehir", value: listing.location },
    ],
    shareUrl,
    shareText: `${vehicleFullName} — ${listing.price}`,
    sold: listing.sold,
  };

  return (
    <>
      <header className="relative overflow-hidden border-b border-black/25">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <Image
            src={bannerImageSrc}
            alt={vehicleFullName}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="container relative z-10 py-12 lg:py-16">
          <nav
            className="flex flex-wrap items-center gap-2 text-sm text-white/90"
            aria-label="Sayfa konumu"
          >
            <Link
              href="/"
              className="transition-colors hover:text-white hover:underline"
            >
              Ana Sayfa
            </Link>
            <ChevronRight
              className="h-4 w-4 shrink-0 text-white/50"
              aria-hidden
            />
            <Link
              href="/ilanlar"
              className="transition-colors hover:text-white hover:underline"
            >
              İlanlar
            </Link>
            <ChevronRight
              className="h-4 w-4 shrink-0 text-white/50"
              aria-hidden
            />
            <span
              className="font-medium text-white"
              aria-current="page"
            >
              {vehicleFullName}
            </span>
          </nav>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold tracking-tight text-white md:text-4xl">
            {vehicleFullName}
          </h1>
        </div>
      </header>

      <div className="container pt-8 pb-10 lg:pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-10 lg:col-span-8">
          <ListingDetailGallery
            images={listing.gallery}
            alt={titleShort}
            priority
          />

          <div className="lg:hidden">
            <ListingActionPanel {...panelProps} />
          </div>

          <section className="rounded-2xl border border-outline-variant/15 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-6 text-xl font-bold tracking-tight text-on-surface sm:text-2xl">
              Araç Açıklaması
            </h2>
            <div className="max-w-none space-y-4 text-base leading-[1.85] text-on-surface-variant">
              {listing.description.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          <ListingExpertiseSection
            regions={listing.expertiseRegions}
            damagedParts={listing.damagedParts}
          />
        </div>

        <div className="hidden lg:col-span-4 lg:block">
          <div className="lg:sticky lg:top-28">
            <ListingActionPanel {...panelProps} />
          </div>
        </div>
        </div>

        <section className="mt-16 border-t border-outline-variant/20 pt-14">
        <h2 className="mb-10 text-2xl font-bold tracking-tight text-on-surface md:text-3xl">
          Benzer İlanlar
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {similar.map((v) => (
            <VehicleCard
              key={v.id}
              brand={v.brand}
              model={v.model}
              modelYear={v.modelYear}
              km={v.km}
              price={v.price}
              location={v.location}
              imageUrl={v.imageUrl}
              damageLevel={v.damageLevel}
              href={v.href}
              sold={v.sold}
            />
          ))}
        </div>
        </section>
      </div>
    </>
  );
}
