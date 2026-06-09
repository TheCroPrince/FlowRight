import type { Metadata } from "next";
import { BadgePercent } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Coupons",
  description: "Demo coupons for fictional FlowRight plumbing, drain, and HVAC services."
};

export default function CouponsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Coupons"
        title="$55 off any plumbing, drain, or HVAC service"
        description="A conversion-focused coupon page for the fictional FlowRight portfolio demo."
      />
      <section className="bg-white py-16">
        <Container className="grid gap-5 md:grid-cols-3">
          {["Plumbing service", "Drain cleaning", "HVAC repair"].map((offer) => (
            <article key={offer} className="rounded-lg border border-slate-200 bg-flow-cloud p-6">
              <BadgePercent aria-hidden="true" className="h-8 w-8 text-flow-red" />
              <p className="mt-5 text-sm font-black uppercase text-flow-blue">{offer}</p>
              <h2 className="mt-2 text-3xl font-black text-flow-navy">$55 off</h2>
              <p className="mt-3 text-sm leading-6 text-slate-700">Demo offer. Cannot be redeemed because FlowRight is fictional.</p>
              <Button className="mt-6" href="/book" variant="danger">
                Schedule Online
              </Button>
            </article>
          ))}
        </Container>
      </section>
    </main>
  );
}
