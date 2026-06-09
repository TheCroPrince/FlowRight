import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { BookingForm } from "@/components/sections/booking-form";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceGrid } from "@/components/sections/service-grid";
import { Container } from "@/components/ui/container";
import { breadcrumbJsonLd, locationJsonLd, serializeJsonLd } from "@/lib/schema";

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

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            locationJsonLd(location),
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
          </div>
          <BookingForm locations={locations} services={services} />
        </Container>
      </section>
      <ServiceGrid title={`Popular services in ${location.name}`} services={services.filter((service) => service.featured).slice(0, 6)} variant="compact" />
    </main>
  );
}
