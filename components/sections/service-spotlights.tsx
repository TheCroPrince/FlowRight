import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

const spotlights = [
  {
    title: "Drain cleaning services in Calgary and Southern Alberta",
    body: "Slow drains, sewer backups, and recurring clogs can point to deeper issues. FlowRight uses modern diagnostic tools and practical repair options to restore flow while helping homeowners understand what caused the problem."
  },
  {
    title: "Furnace and HVAC service when Alberta weather matters",
    body: "Southern Alberta weather can change quickly. FlowRight helps homeowners prepare for cold snaps, improve indoor comfort, and keep heating systems operating safely through seasonal maintenance and responsive repair."
  },
  {
    title: "Frozen pipe prevention and winter readiness",
    body: "Cold winters can put supply lines, outdoor taps, garages, and poorly insulated areas at risk. FlowRight helps identify vulnerable areas and provides practical recommendations before freezing causes expensive damage."
  },
  {
    title: "Water damage cleanup and restoration support",
    body: "When water spreads into floors, walls, or utility areas, quick action matters. FlowRight helps stop the source, coordinate cleanup, and reduce the chance of further damage."
  }
];

export function ServiceSpotlights() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="max-w-3xl">
          <p className="font-black uppercase text-flow-blue">Home system support</p>
          <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">
            Practical help for the problems homeowners actually face
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {spotlights.map((spotlight, index) => (
            <Reveal key={spotlight.title} delay={index * 0.04}>
              <article className="h-full rounded-lg border border-slate-200 bg-flow-cloud p-6">
                <h3 className="text-2xl font-black text-flow-navy">{spotlight.title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{spotlight.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
