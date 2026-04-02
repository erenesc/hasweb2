import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ServiceContactSidebar } from "@/components/hizmetler/ServiceContactSidebar";
import { ServiceFaqAccordion } from "@/components/hizmetler/ServiceFaqAccordion";
import { ServiceOtherLinks } from "@/components/hizmetler/ServiceOtherLinks";
import { ServiceTrustBadges } from "@/components/hizmetler/ServiceTrustBadges";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  SERVICES_DETAIL,
  getServiceBySlug,
} from "@/data/servicesDetail";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICES_DETAIL.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Hizmet bulunamadı | Digital Atelier" };
  }
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const canonical = base ? `${base}/hizmetler/${slug}` : undefined;
  return {
    title: `${service.pageTitle} | Digital Atelier`,
    description: service.metaDescription,
    ...(canonical ? { alternates: { canonical } } : {}),
  };
}

export default async function HizmetDetayPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherNav = SERVICES_DETAIL.map((s) => ({
    slug: s.slug,
    breadcrumbLabel: s.breadcrumbLabel,
  }));

  return (
    <>
      <PageHeader
        title={service.pageTitle}
        description={service.headerDescription}
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Hizmetler", href: "/hizmetler" },
          { label: service.breadcrumbLabel },
        ]}
        bannerImage={{
          src: service.bannerImage,
          alt: service.bannerAlt,
          priority: true,
        }}
      />

      <div className="bg-white">
        <div className="container py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-1 space-y-10 lg:col-span-8">
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-md ring-1 ring-outline-variant/10">
                <Image
                  src={service.mainImage}
                  alt={service.mainImageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  priority
                />
              </div>

              <div className="space-y-5 text-base leading-[1.85] text-on-surface-variant [&_strong]:font-semibold [&_strong]:text-on-surface">
                {service.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div>
                <h2 className="mb-6 text-xl font-bold tracking-tight text-on-surface md:text-2xl">
                  Hizmet süreci
                </h2>
                <ol className="space-y-5">
                  {service.processSteps.map((step, index) => (
                    <li
                      key={step.title}
                      className="flex gap-4 rounded-xl border border-outline-variant/15 bg-surface-alt/40 p-4 md:gap-5 md:p-5"
                    >
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm"
                        aria-hidden
                      >
                        {index + 1}
                      </span>
                      <div className="flex min-w-0 flex-1 gap-3 md:gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                          <step.Icon className="h-5 w-5" strokeWidth={2} />
                        </span>
                        <div>
                          <h3 className="font-bold text-on-surface md:text-lg">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-on-surface-variant md:text-base">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <aside className="order-2 space-y-6 lg:col-span-4">
              <ServiceContactSidebar serviceTitle={service.pageTitle} />
              <ServiceOtherLinks
                currentSlug={service.slug}
                allServices={otherNav}
              />
              <ServiceTrustBadges />
            </aside>
          </div>
        </div>
      </div>

      <ServiceFaqAccordion
        items={service.faqs}
        heading={`${service.breadcrumbLabel} — Sıkça sorulan sorular`}
      />
    </>
  );
}
