"use client";

import L from "leaflet";
import Link from "next/link";
import { Circle, MapContainer, Marker, Popup, TileLayer, ZoomControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export type MapMarker = {
  lat: number;
  lng: number;
  label: string;
  sublabel?: string;
  href?: string;
  primary?: boolean;
};

export type LeafletMapProps = {
  markers: MapMarker[];
  center?: [number, number];
  zoom?: number;
  bounds?: [[number, number], [number, number]];
  circle?: { lat: number; lng: number; meters: number };
};

function pinIcon(primary?: boolean) {
  const fill = primary ? "#101b3f" : "#e53935";
  const dot = primary ? "#17c6d3" : "#ffffff";
  const w = primary ? 40 : 30;
  const h = primary ? 52 : 39;
  const html = `<span style="display:block;filter:drop-shadow(0 4px 5px rgba(15,23,42,0.4))"><svg width="${w}" height="${h}" viewBox="0 0 34 44" xmlns="http://www.w3.org/2000/svg"><path d="M17 0C7.6 0 0 7.6 0 17c0 12 17 27 17 27s17-15 17-27C34 7.6 26.4 0 17 0z" fill="${fill}"/><circle cx="17" cy="17" r="6.5" fill="${dot}"/></svg></span>`;
  return L.divIcon({
    html,
    className: "flowright-pin",
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
    popupAnchor: [0, -h + 6]
  });
}

export default function LeafletMap({ markers, center, zoom = 11, bounds, circle }: LeafletMapProps) {
  return (
    <MapContainer
      bounds={bounds}
      boundsOptions={{ padding: [38, 38] }}
      center={center}
      zoom={zoom}
      scrollWheelZoom={false}
      zoomControl={false}
      style={{ height: "100%", width: "100%" }}
      className="z-0 bg-flow-cloud"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, &copy; <a href="https://carto.com/attribution/">CARTO</a>'
        url="https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=cb1_5pp0_1_79ef1318fa4ea2d40f80bb52"
      />
      <ZoomControl position="bottomright" />
      {circle ? (
        <Circle
          center={[circle.lat, circle.lng]}
          radius={circle.meters}
          pathOptions={{ color: "#2563eb", weight: 1.5, fillColor: "#2563eb", fillOpacity: 0.08 }}
        />
      ) : null}
      {markers.map((marker) => (
        <Marker
          key={`${marker.lat}-${marker.lng}-${marker.label}`}
          title={marker.label}
          position={[marker.lat, marker.lng]}
          icon={pinIcon(marker.primary)}
        >
          <Popup>
            <span className="block font-display text-base font-black text-flow-navy">{marker.label}</span>
            {marker.sublabel ? <span className="block text-sm text-slate-600">{marker.sublabel}</span> : null}
            {marker.href ? (
              <Link className="mt-1 inline-block text-sm font-bold text-flow-blue" href={marker.href}>
                View details
              </Link>
            ) : null}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
