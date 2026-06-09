import type { Metadata } from "next";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { BookingForm } from "@/components/sections/booking-form";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { breadcrumbJsonLd, serializeJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Schedule Online",
  description: "Submit a simulated FlowRight service request for the portfolio demo."
};

export default function BookPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Home", item: "/" },
              { name: "Schedule Online", item: "/book" }
            ])
          )
        }}
      />
      <PageHero
        eyebrow="Schedule Online"
        title="Tell us what is going on"
        description="This simulated booking flow validates inputs, shows a loading state, and returns a demo reference number without sending or storing data."
      />
      <section className="bg-flow-cloud py-16">
        <Container className="max-w-5xl">
          <BookingForm locations={locations} services={services} />
        </Container>
      </section>
    </main>
  );
}
