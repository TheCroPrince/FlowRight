import { BadgeCheck, ClipboardList, MessageSquareText, Truck } from "lucide-react";
import type { Service } from "@/data/services";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

const icons = [MessageSquareText, Truck, ClipboardList, BadgeCheck];

export function ServiceDayTimeline({ service }: { service: Service }) {
  const arrivalNote =
    service.urgency === "emergency"
      ? "Emergencies jump the dispatch queue — you get the earliest crew available."
      : service.urgency === "same-day"
        ? "Same-day windows are confirmed by text with a live arrival estimate."
        : "You get a confirmed arrival window the day before, plus a heads-up text when the technician is en route.";

  const steps = [
    {
      title: "Confirmation & prep",
      description:
        "You receive a confirmation with your technician's name and photo, plus anything worth doing before we arrive (like clearing access to the area)."
    },
    {
      title: "Arrival window",
      description: arrivalNote
    },
    {
      title: "Diagnosis & upfront options",
      description:
        "The technician inspects the issue, explains what's going on in plain language, and presents options with pricing before any work begins."
    },
    {
      title: "Work, cleanup & summary",
      description:
        "Work is completed with floor protection and a full cleanup, and you receive a post-visit summary with photos and recommendations."
    }
  ];

  const serviceName = service.title.toLowerCase();
  const article = /^[aeiou]/.test(serviceName) ? "an" : "a";

  return (
    <section className="bg-flow-navy py-20 text-white">
      <Container>
        <div className="max-w-3xl">
          <p className="font-black uppercase text-flow-cyan">What to expect</p>
          <h2 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">
            How {article} {serviceName} visit works
          </h2>
        </div>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={step.title} delay={index * 0.06} className="h-full">
                <li className="relative flex h-full flex-col rounded-lg border border-white/15 bg-white/5 p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-md bg-flow-cyan text-flow-navy">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <span className="font-display text-4xl font-black text-white/20">{index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-black">{step.title}</h3>
                  <p className="mt-2 leading-7 text-blue-100">{step.description}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
