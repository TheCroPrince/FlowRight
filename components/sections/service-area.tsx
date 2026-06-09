import type { Location } from "@/data/locations";
import { dispatchHub } from "@/data/locations";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { MapFrame } from "@/components/map/map-frame";

export function ServiceArea({ locations }: { locations: Location[] }) {
  const lats = [dispatchHub.lat, ...locations.map((location) => location.lat)];
  const lngs = [dispatchHub.lng, ...locations.map((location) => location.lng)];
  const bounds: [[number, number], [number, number]] = [
    [Math.min(...lats), Math.min(...lngs)],
    [Math.max(...lats), Math.max(...lngs)]
  ];

  const markers = [
    {
      lat: dispatchHub.lat,
      lng: dispatchHub.lng,
      label: "FlowRight Dispatch",
      sublabel: "Calgary hub · 7 days a week",
      href: "/locations/calgary",
      primary: true
    },
    ...locations
      .filter((location) => location.slug !== "calgary")
      .map((location) => ({
        lat: location.lat,
        lng: location.lng,
        label: location.name,
        sublabel: `${location.name}, ${location.region}`,
        href: `/locations/${location.slug}`
      }))
  ];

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

        <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl shadow-slate-950/10">
          <div className="pointer-events-none absolute left-4 top-4 z-[500] rounded-lg bg-flow-navy/95 p-3 text-white shadow-lg shadow-slate-950/25 backdrop-blur">
            <p className="text-[11px] font-black uppercase text-flow-cyan">{siteConfig.shortName} dispatch</p>
            <p className="text-lg font-black leading-none">Calgary hub</p>
          </div>
          <MapFrame
            className="h-[300px] w-full sm:h-[460px]"
            bounds={bounds}
            markers={markers}
            circle={{ lat: dispatchHub.lat, lng: dispatchHub.lng, meters: dispatchHub.radiusMeters }}
          />
        </div>
      </Container>
    </section>
  );
}
