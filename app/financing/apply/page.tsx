import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { locations } from "@/data/locations";
import { financingRequirements } from "@/data/financing";
import { FinancingForm } from "@/components/sections/financing-form";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { breadcrumbJsonLd, serializeJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Apply for Financing",
  description:
    "Demo financing pre-qualification for fictional FlowRight. See typical requirements and the simulated application flow."
};

export default function FinancingApplyPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Home", item: "/" },
              { name: "Financing", item: "/financing" },
              { name: "Apply", item: "/financing/apply" }
            ])
          )
        }}
      />
      <PageHero
        eyebrow="Financing application"
        title="Apply for financing in minutes"
        description="Complete a short pre-qualification to see your demo options. This simulated flow validates your details and returns a reference number - nothing is submitted or credit-checked."
      />
      <section className="bg-white py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <div className="rounded-lg border border-slate-200 bg-flow-cloud p-6">
              <p className="font-black uppercase text-flow-blue">What you'll need</p>
              <h2 className="mt-2 font-display text-2xl font-black text-flow-navy">Typical requirements</h2>
              <ul className="mt-5 grid gap-3">
                {financingRequirements.map((requirement) => (
                  <li key={requirement} className="flex items-start gap-3 text-sm font-semibold leading-6 text-slate-700">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-flow-cyan" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 flex items-start gap-3 rounded-lg border border-slate-200 p-5">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-flow-blue" />
              <p className="text-sm font-semibold leading-6 text-slate-600">
                Pre-qualification uses a soft check that does not affect your credit score. A hard check may apply before final
                approval on larger amounts.
              </p>
            </div>
          </div>
          <FinancingForm locations={locations} />
        </Container>
      </section>
    </main>
  );
}
