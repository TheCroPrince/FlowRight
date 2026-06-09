import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms notes for the fictional FlowRight portfolio demo."
};

export default function TermsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Terms"
        title="Demo terms of use"
        description="These terms explain that FlowRight is a fictional portfolio website, not an operating service company."
      />
      <section className="bg-white py-16">
        <Container className="max-w-3xl">
          <h2 className="font-display text-3xl font-black text-flow-navy">No real services</h2>
          <p className="mt-4 leading-7 text-slate-700">
            FlowRight Plumbing & HVAC is a fictional demo company. Service requests, coupons, financing language, reviews, and app promotion are sample content for portfolio presentation.
          </p>
          <h2 className="mt-10 font-display text-3xl font-black text-flow-navy">No professional advice</h2>
          <p className="mt-4 leading-7 text-slate-700">
            Content is illustrative and should not be treated as plumbing, HVAC, legal, financial, or emergency guidance.
          </p>
        </Container>
      </section>
    </main>
  );
}
