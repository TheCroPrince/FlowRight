import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

export function TrustIntro() {
  const cues = ["Clear communication", "Clean workmanship", "Reliable results"];

  return (
    <section className="bg-white py-20">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <p className="font-black uppercase text-flow-blue">Trusted local service</p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">
            Trusted plumbing & HVAC experts for Southern Alberta homes and businesses
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-lg leading-8 text-slate-700">
            FlowRight provides professional plumbing, heating, drain, water quality, and cleanup services across Calgary and surrounding communities. From emergency leaks and frozen pipes to furnace repairs and preventative maintenance plans, our technicians focus on a calm process from first call to final walkthrough.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {cues.map((cue) => (
              <div key={cue} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-flow-cloud p-3 text-sm font-extrabold text-flow-navy">
                <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-flow-cyan" />
                {cue}
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
