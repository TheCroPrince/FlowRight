import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Financing",
  description: "Demo financing page for fictional FlowRight service upgrades."
};

const benefits = ["Urgent repairs", "System replacements", "Planned upgrades", "Maintenance bundles"];

export default function FinancingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Financing"
        title="Flexible options for larger repairs and upgrades"
        description="A fictional financing page that demonstrates how service businesses can explain payment options clearly."
      />
      <section className="bg-white py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg bg-flow-navy p-8 text-white">
            <p className="font-black uppercase text-flow-cyan">Demo financing</p>
            <h2 className="mt-3 font-display text-4xl font-black">Make the right repair manageable</h2>
            <p className="mt-4 text-blue-100">Financing shown for demo purposes. Subject to approval in a real implementation.</p>
            <Button className="mt-7" href="/book" variant="danger">
              Start a Request
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-flow-cloud p-4 font-extrabold text-flow-navy">
                <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-flow-cyan" />
                {benefit}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
