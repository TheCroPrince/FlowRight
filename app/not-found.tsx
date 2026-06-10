import type { Metadata } from "next";
import { Droplets, Wrench } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page Not Found"
};

export default function NotFound() {
  return (
    <main>
      <section className="bg-flow-cloud py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-black uppercase text-flow-blue">404 — Page not found</p>
            <h1 className="mt-3 font-display text-5xl font-black leading-tight text-flow-navy sm:text-6xl">
              Looks like this page sprang a leak.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
              The page you're looking for has been capped off, rerouted, or never existed. Let's get the flow going in the right
              direction.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/" variant="secondary">
                Back to Home
              </Button>
              <Button href="/services" variant="outline">
                Browse Services
              </Button>
              <Button href="/book" variant="danger">
                Schedule Online
              </Button>
            </div>
            <p className="mt-8 text-sm font-semibold text-slate-500">
              Need a human? Call{" "}
              <a className="font-black text-flow-blue" href={siteConfig.phoneHref}>
                {siteConfig.phoneDisplay}
              </a>{" "}
              — our demo dispatch desk never sleeps.
            </p>
          </div>
          <div className="relative mx-auto grid h-64 w-64 place-items-center rounded-full bg-white shadow-xl shadow-slate-950/10 sm:h-80 sm:w-80">
            <div className="absolute inset-6 rounded-full border-2 border-dashed border-flow-cyan/40" />
            <Wrench aria-hidden="true" className="h-24 w-24 text-flow-navy sm:h-32 sm:w-32" />
            <Droplets aria-hidden="true" className="absolute right-12 top-12 h-10 w-10 text-flow-cyan sm:right-16 sm:top-14" />
            <span className="absolute -bottom-3 rounded-full bg-flow-red px-5 py-2 font-display text-xl font-black text-white shadow-lg">
              404
            </span>
          </div>
        </Container>
      </section>
    </main>
  );
}
