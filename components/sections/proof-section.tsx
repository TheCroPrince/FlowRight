import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

export function ProofSection() {
  return (
    <section className="bg-flow-navy py-20 text-white">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="font-black uppercase text-flow-cyan">Leave it to the pros</p>
          <h2 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">A cleaner service process for urgent home-system problems</h2>
          <p className="mt-5 text-lg leading-8 text-blue-100">
            When something goes wrong behind the walls, under the floor, or inside your mechanical room, you need more than a quick patch.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {siteConfig.proofPoints.map((point, index) => (
            <Reveal key={point.title} delay={index * 0.04}>
              <article className="h-full rounded-lg border border-white/15 bg-white/8 p-5">
                <p className="text-sm font-black uppercase text-flow-cyan">{point.title}</p>
                <p className="mt-3 text-sm leading-6 text-blue-50">{point.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
