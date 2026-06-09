import { siteConfig } from "@/data/site";
import type { Location } from "@/data/locations";
import type { Service } from "@/data/services";

type BreadcrumbItem = {
  name: string;
  item: string;
};

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: siteConfig.name,
    description: siteConfig.description,
    telephone: "+1-403-555-0148",
    url: siteConfig.url,
    areaServed: [...siteConfig.serviceAreaCommunities],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Calgary",
      addressRegion: "AB",
      addressCountry: "CA"
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59"
      }
    ]
  };
}

export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.longDescription,
    provider: {
      "@type": "Plumber",
      name: siteConfig.name,
      telephone: "+1-403-555-0148"
    },
    areaServed: [...siteConfig.serviceAreaCommunities],
    serviceType: service.categoryLabel
  };
}

export function locationJsonLd(location: Location) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${siteConfig.name} - ${location.name}`,
    description: location.intro,
    telephone: "+1-403-555-0148",
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.name
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: location.name,
      addressRegion: location.region,
      addressCountry: "CA"
    }
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.item}`
    }))
  };
}
