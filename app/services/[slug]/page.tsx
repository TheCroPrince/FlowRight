import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceDayTimeline } from "@/components/sections/service-day-timeline";
import { ServiceGrid } from "@/components/sections/service-grid";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { breadcrumbJsonLd, serializeJsonLd, serviceJsonLd } from "@/lib/schema";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {};
  }

  return {
    title: `${service.title} in Calgary`,
    description: `${service.longDescription} Fictional FlowRight demo service page for Calgary and Southern Alberta.`
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            serviceJsonLd(service),
            breadcrumbJsonLd([
              { name: "Home", item: "/" },
              { name: "Services", item: "/services" },
              { name: service.title, item: `/services/${service.slug}` }
            ])
          ])
        }}
      />
      <PageHero eyebrow={service.categoryLabel} title={`${service.title} in Calgary`} description={service.longDescription} />
      <section className="bg-white py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.72fr]">
          <div>
            <h2 className="font-display text-4xl font-black text-flow-navy">What FlowRight helps with</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.commonIssues.map((issue) => (
                <div key={issue} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-flow-cloud p-4 font-bold text-flow-navy">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-flow-cyan" />
                  {issue}
                </div>
              ))}
            </div>
            <h3 className="mt-10 text-2xl font-black text-flow-navy">Service benefits</h3>
            <div className="mt-4 grid gap-3">
              {service.benefits.map((benefit) => (
                <p key={benefit} className="rounded-lg border border-slate-200 bg-white p-4 font-semibold text-slate-700">
                  {benefit}
                </p>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-lg border border-slate-200 bg-flow-navy p-6 text-white shadow-xl shadow-slate-950/15">
            <p className="font-black uppercase text-flow-cyan">Ready when you are</p>
            <h2 className="mt-3 text-3xl font-black">Book {service.title.toLowerCase()}</h2>
            <p className="mt-3 text-blue-100">Choose your preferred window and a fictional coordinator would follow up in a real implementation.</p>
            <div className="mt-6 grid gap-3">
              <Button href="/book" variant="danger">
                {service.ctaLabel}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="light">
                Ask a Question
              </Button>
            </div>
          </aside>
        </Container>
      </section>
      <ServiceDayTimeline service={service} />
      <ServiceGrid title="Related services" services={related} variant="compact" />
      <section className="bg-flow-cloud py-14">
        <Container>
          <p className="text-sm font-black uppercase text-flow-blue">Available in</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {locations.slice(0, 8).map((location) => (
              <a
                key={location.slug}
                className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-flow-navy hover:text-flow-blue"
                href={`/locations/${location.slug}`}
              >
                {location.name}
              </a>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
