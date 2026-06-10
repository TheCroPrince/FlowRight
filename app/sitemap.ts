import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/blog", "/book", "/coupons", "/financing", "/financing/apply", "/contact", "/privacy", "/terms"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7
    })),
    ...services.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    ...locations.map((location) => ({
      url: `${siteConfig.url}/locations/${location.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(`${post.date}T12:00:00`),
      changeFrequency: "yearly" as const,
      priority: 0.6
    }))
  ];
}
