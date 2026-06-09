"use client";

import dynamic from "next/dynamic";
import type { LeafletMapProps } from "./leaflet-map";

const LeafletMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center bg-flow-cloud">
      <span className="text-sm font-bold text-slate-500">Loading map…</span>
    </div>
  )
});

export function MapFrame({ className, ...props }: LeafletMapProps & { className?: string }) {
  return (
    <div className={className}>
      <LeafletMap {...props} />
    </div>
  );
}
