import type { Metadata } from "next";
import { services } from "@/data/services";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceGrid } from "@/components/sections/service-grid";
import { breadcrumbJsonLd, serializeJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Services",
  description: "Plumbing, HVAC, drain cleaning, water quality, and restoration services from fictional FlowRight."
};

export default function ServicesPage() {
  const categories = Array.from(new Set(services.map((service) => service.category)));

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Home", item: "/" },
              { name: "Services", item: "/services" }
            ])
          )
        }}
      />
      <PageHero
        eyebrow="Services"
        title="Plumbing, HVAC, drains, cleanup, and maintenance"
        description="Explore FlowRight service categories built for urgent calls, planned maintenance, and long-term home-system reliability."
      />
      {categories.map((category) => {
        const items = services.filter((service) => service.category === category);
        return (
          <section key={category} id={category}>
            <ServiceGrid
              title={items[0]?.categoryLabel ?? category}
              description="Service pages are content-driven so future local-business demos can swap offers, proof points, and calls to action without rebuilding the layout."
              services={items}
              variant="compact"
            />
          </section>
        );
      })}
    </main>
  );
}
