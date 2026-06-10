import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dispatchHub, locations } from "@/data/locations";
import { locationFaqs } from "@/data/location-faqs";
import { locationReviews } from "@/data/location-reviews";
import { services } from "@/data/services";
import { BookingForm } from "@/components/sections/booking-form";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { MapFrame } from "@/components/map/map-frame";
import { PageHero } from "@/components/sections/page-hero";
import { Reviews } from "@/components/sections/reviews";
import { ServiceGrid } from "@/components/sections/service-grid";
import { Container } from "@/components/ui/container";
import { breadcrumbJsonLd, faqPageJsonLd, locationJsonLd, serializeJsonLd } from "@/lib/schema";

type LocationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);

  if (!location) {
    return {};
  }

  return {
    title: `Plumbing & HVAC Services in ${location.name}`,
    description: `${location.intro} Fictional FlowRight location page for Southern Alberta.`
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);

  if (!location) {
    notFound();
  }

  const mapMarkers = [
    {
      lat: location.lat,
      lng: location.lng,
      label: location.name,
      sublabel: `${location.name}, ${location.region}`,
      primary: true
    },
    ...(location.slug === "calgary"
      ? []
      : [
          {
            lat: dispatchHub.lat,
            lng: dispatchHub.lng,
            label: "FlowRight Dispatch",
            sublabel: "Calgary hub",
            href: "/locations/calgary"
          }
        ])
  ];

  const faqs = locationFaqs[location.slug] ?? [];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            locationJsonLd(location),
            ...(faqs.length > 0 ? [faqPageJsonLd(faqs)] : []),
            breadcrumbJsonLd([
              { name: "Home", item: "/" },
              { name: "Locations", item: "/locations/calgary" },
              { name: location.name, item: `/locations/${location.slug}` }
            ])
          ])
        }}
      />
      <PageHero eyebrow={`${location.name}, ${location.region}`} title={location.headline} description={location.intro} />
      <section className="bg-white py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-black uppercase text-flow-blue">Local coverage</p>
            <h2 className="mt-3 font-display text-4xl font-black text-flow-navy">Neighborhoods and nearby areas</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {location.neighborhoods.map((neighborhood) => (
                <div key={neighborhood} className="rounded-lg border border-slate-200 bg-flow-cloud p-4 font-extrabold text-flow-navy">
                  {neighborhood}
                </div>
              ))}
            </div>
            <div className="relative mt-6 overflow-hidden rounded-lg border border-slate-200 shadow-lg shadow-slate-950/10">
              <div className="pointer-events-none absolute left-3 top-3 z-[500] rounded-md bg-flow-navy/95 px-3 py-2 text-white shadow-lg shadow-slate-950/25">
                <p className="text-[10px] font-black uppercase text-flow-cyan">Service coverage</p>
                <p className="text-sm font-black leading-none">{location.name}, {location.region}</p>
              </div>
              <MapFrame
                className="h-[320px] w-full"
                center={[location.lat, location.lng]}
                zoom={11}
                markers={mapMarkers}
                circle={{ lat: location.lat, lng: location.lng, meters: 22000 }}
              />
            </div>
          </div>
          <BookingForm locations={locations} services={services} />
        </Container>
      </section>
      {locationReviews[location.slug] ? (
        <Reviews
          tone="cloud"
          title={`What ${location.name} homeowners say`}
          ratingLabel={`Rated 4.9 in ${location.name}`}
          reviews={locationReviews[location.slug]}
        />
      ) : null}
      <ServiceGrid title={`Popular services in ${location.name}`} services={services.filter((service) => service.featured).slice(0, 6)} variant="compact" />
      {faqs.length > 0 ? (
        <FaqAccordion eyebrow={`${location.name} FAQ`} title={`Common questions from ${location.name} homeowners`} items={faqs} />
      ) : null}
    </main>
  );
}
