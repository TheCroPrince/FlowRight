import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";

const armatirServices = [
  { number: "01", label: "Modern websites" },
  { number: "02", label: "Business automation" },
  { number: "03", label: "AI integrations" },
  { number: "04", label: "Dashboards & internal tools" }
];

export function ArmatirBanner() {
  return (
    <section aria-label="About Armatir, the studio behind this demo" className="bg-flow-cloud pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0c0e14] p-8 shadow-2xl shadow-slate-950/30 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-40 h-96 w-96 rounded-full bg-[#2f6bf0]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:44px_44px]"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-white/10 bg-white/5">
                  <Image alt="Armatir logo" height={28} src="/brand/armatir-mark.png" width={28} />
                </span>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#9aa1ad]">
                  Armatir — Technical Solutions Builder
                </p>
              </div>
              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                FlowRight is a demo. Your website doesn&apos;t have to be.
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-[#9aa1ad]">
                This site was designed and built by Armatir to show what a modern service business can look like
                online — websites, automation, and AI-powered systems. From idea to launch, without the chaos.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  className="group inline-flex min-h-12 items-center gap-2 rounded-md bg-[#2f6bf0] px-6 font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#2558cd]"
                  href="https://armatir.com"
                  rel="noreferrer"
                  target="_blank"
                >
                  Visit Armatir.com
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <span className="font-mono text-sm text-[#5d6573]">armatir.com</span>
              </div>
            </div>

            <ul className="grid gap-3">
              {armatirServices.map((service) => (
                <li
                  key={service.number}
                  className="flex items-center gap-4 rounded-lg border border-white/8 bg-white/4 px-5 py-4"
                >
                  <span className="font-mono text-xs font-bold text-[#5e8df5]">{service.number}</span>
                  <span className="text-sm font-semibold text-slate-200">{service.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
