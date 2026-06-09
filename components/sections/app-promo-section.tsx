import { QrCode, Smartphone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";

export function AppPromoSection() {
  return (
    <section className="bg-white py-20" id="app">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="font-black uppercase text-flow-blue">Introducing the FlowRight Home App</p>
          <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">
            Booking, reminders, and service history in one simple place
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            Book service, view appointment windows, track maintenance reminders, and keep a simple history of completed work.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {siteConfig.appFeatures.map((feature) => (
              <div key={feature} className="rounded-md border border-slate-200 bg-flow-cloud px-4 py-3 text-sm font-extrabold text-flow-navy">
                {feature}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-[0.82fr_1fr] sm:items-end">
          <div className="rounded-lg border border-slate-200 bg-flow-cloud p-5 shadow-sm">
            <QrCode aria-hidden="true" className="h-8 w-8 text-flow-blue" />
            <div className="mt-5 grid aspect-square grid-cols-5 gap-1 rounded-md bg-white p-3">
              {Array.from({ length: 25 }).map((_, index) => (
                <span
                  key={index}
                  className={index % 2 === 0 || index === 7 || index === 18 ? "rounded-sm bg-flow-navy" : "rounded-sm bg-cyan-100"}
                />
              ))}
            </div>
            <p className="mt-4 text-sm font-bold text-slate-600">Demo QR visual</p>
          </div>
          <div className="rounded-lg bg-flow-navy p-4 shadow-2xl shadow-slate-950/20">
            <div className="rounded-lg bg-white p-4">
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-slate-200" />
              <div className="rounded-md bg-flow-cloud p-4">
                <Smartphone aria-hidden="true" className="h-7 w-7 text-flow-blue" />
                <p className="mt-4 text-xs font-black uppercase text-flow-blue">Next appointment</p>
                <p className="mt-1 text-2xl font-black text-flow-navy">Today, 2-4 PM</p>
                <div className="mt-5 rounded-md bg-white p-3 text-sm font-bold text-slate-600">Technician arrival window confirmed</div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
