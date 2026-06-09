export type Location = {
  slug: string;
  name: string;
  region: string;
  headline: string;
  intro: string;
  neighborhoods: string[];
  lat: number;
  lng: number;
};

/** Approximate Calgary dispatch hub used as the home-map center. */
export const dispatchHub = {
  name: "Calgary dispatch hub",
  lat: 51.0447,
  lng: -114.0719,
  /** Service-area radius in metres for the map overlay. */
  radiusMeters: 65000
};

export const locations: Location[] = [
  {
    slug: "calgary",
    name: "Calgary",
    region: "AB",
    headline: "Plumbing & HVAC services in Calgary",
    intro: "Plumbing, HVAC, drain, and water cleanup service for Calgary homes and businesses.",
    neighborhoods: ["Beltline", "Kensington", "Mahogany", "Bridgeland", "Signal Hill"],
    lat: 51.0447,
    lng: -114.0719
  },
  {
    slug: "airdrie",
    name: "Airdrie",
    region: "AB",
    headline: "Reliable service for Airdrie homes",
    intro: "Reliable service support for growing homes, properties, and businesses in Airdrie.",
    neighborhoods: ["Bayside", "Coopers Crossing", "Hillcrest", "Reunion"],
    lat: 51.2917,
    lng: -114.0144
  },
  {
    slug: "okotoks",
    name: "Okotoks",
    region: "AB",
    headline: "Premium plumbing and HVAC in Okotoks",
    intro: "Premium plumbing and HVAC service for homeowners and small businesses in Okotoks.",
    neighborhoods: ["Crystal Shores", "Drake Landing", "Downtown Okotoks", "Westmount"],
    lat: 50.7256,
    lng: -113.9749
  },
  {
    slug: "cochrane",
    name: "Cochrane",
    region: "AB",
    headline: "Home system service for Cochrane",
    intro: "Professional home system service for Cochrane and surrounding communities.",
    neighborhoods: ["Sunset Ridge", "Fireside", "Riversong", "Heartland"],
    lat: 51.1894,
    lng: -114.4686
  },
  {
    slug: "chestermere",
    name: "Chestermere",
    region: "AB",
    headline: "Plumbing, HVAC, and drains in Chestermere",
    intro: "FlowRight supports Chestermere homes with plumbing, HVAC, drains, and maintenance.",
    neighborhoods: ["Kinniburgh", "Westmere", "Rainbow Falls", "Dawson's Landing"],
    lat: 51.038,
    lng: -113.8214
  },
  {
    slug: "high-river",
    name: "High River",
    region: "AB",
    headline: "Service support across High River",
    intro: "Service support for plumbing, HVAC, and cleanup needs in High River.",
    neighborhoods: ["Montrose", "Sunshine Meadow", "Hampton Hills", "Vista Mirage"],
    lat: 50.5808,
    lng: -113.8743
  },
  {
    slug: "strathmore",
    name: "Strathmore",
    region: "AB",
    headline: "Responsive home service in Strathmore",
    intro: "Responsive service for Strathmore homeowners and businesses.",
    neighborhoods: ["Edgefield", "Hillview", "Lakewood", "Wildflower"],
    lat: 51.0376,
    lng: -113.4001
  },
  {
    slug: "canmore",
    name: "Canmore",
    region: "AB",
    headline: "Premium support for Canmore properties",
    intro: "Premium plumbing and HVAC support for Canmore properties and mountain homes.",
    neighborhoods: ["Three Sisters", "Silvertip", "Spring Creek", "Eagle Terrace"],
    lat: 51.0884,
    lng: -115.3479
  }
];
