import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  ListingFiltersDesktop,
  ListingFiltersMobile,
} from "@/components/listings/ListingFilters";
import { ListingToolbar } from "@/components/listings/ListingToolbar";
import { VehicleCard } from "@/components/ui/VehicleCard";
import { LISTING_TOTAL_COUNT, LISTING_VEHICLES } from "@/data/listingsMock";

export const metadata: Metadata = {
  title: "Hasarlı Araç İlanları | Digital Atelier",
  description:
    "Güncel hasarlı araç ilanları: marka, model, fiyat ve hasar durumuna göre filtreleyin.",
};

const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80";

export default function IlanlarPage() {
  return (
    <>
      <PageHeader
        title="Hasarlı Araç İlanları"
        description="Güncel portföyümüzdeki hasarlı araç ilanlarını inceleyin; filtrelerle size uygun seçenekleri hızlıca bulun."
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "İlanlar" },
        ]}
        bannerImage={{
          src: BANNER_IMAGE,
          priority: true,
        }}
      />

      <div className="container py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <aside className="hidden shrink-0 lg:block lg:w-[25%]">
            <ListingFiltersDesktop />
          </aside>

          <div className="min-w-0 flex-1 lg:w-[75%]">
            <ListingToolbar totalCount={LISTING_TOTAL_COUNT} />

            <div className="mb-6 lg:hidden">
              <ListingFiltersMobile />
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {LISTING_VEHICLES.map((v) => (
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
          </div>
        </div>
      </div>
    </>
  );
}
