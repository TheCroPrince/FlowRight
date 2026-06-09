import { MapPin } from "lucide-react";
import type { Location } from "@/data/locations";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";

export function ServiceArea({ locations }: { locations: Location[] }) {
  return (
    <section className="bg-flow-cloud py-20">
      <Container className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <p className="font-black uppercase text-flow-blue">Service area</p>
          <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">
            Serving Calgary and surrounding communities
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            FlowRight proudly serves homeowners and businesses across Southern Alberta, including Calgary, Airdrie, Okotoks, Cochrane, Chestermere, High River, Strathmore, and Canmore.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {locations.slice(0, 8).map((location) => (
              <a
                key={location.slug}
                className="rounded-md border border-slate-200 bg-white px-3 py-3 text-sm font-extrabold text-flow-navy shadow-sm hover:border-flow-blue hover:text-flow-blue"
                href={`/locations/${location.slug}`}
              >
                {location.name}
              </a>
            ))}
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-slate-200 bg-white p-5 shadow-xl shadow-slate-950/10">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(37,99,235,0.08)_1px,transparent_1px),linear-gradient(0deg,rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:44px_44px]" />
          <div className="absolute left-[42%] top-[42%] h-32 w-32 rounded-full border-2 border-flow-cyan bg-cyan-100/40" />
          <div className="absolute left-[35%] top-[34%] h-56 w-56 rounded-full border border-flow-blue/25" />
          <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-between">
            <div className="w-fit rounded-lg bg-flow-navy p-4 text-white shadow-lg shadow-slate-950/25">
              <p className="text-xs font-black uppercase text-flow-cyan">{siteConfig.shortName} dispatch</p>
              <p className="mt-1 text-2xl font-black">Calgary hub</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {locations.slice(0, 4).map((location) => (
                <div key={location.slug} className="flex items-center gap-2 rounded-md bg-white/95 p-3 text-sm font-bold text-flow-navy shadow-sm">
                  <MapPin aria-hidden="true" className="h-4 w-4 text-flow-red" />
                  {location.name}, {location.region}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
