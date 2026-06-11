import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { AppPromoBar } from "@/components/sections/app-promo-bar";
import { LocationCtaBar } from "@/components/sections/location-cta-bar";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";

const metadataTitle = "FlowRight - Plumbing & HVAC Demo";
const metadataDescription = siteConfig.description;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: metadataTitle,
    template: `%s | ${siteConfig.shortName} Demo`
  },
  description: metadataDescription,
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false
    }
  },
  openGraph: {
    title: metadataTitle,
    description: metadataDescription,
    url: siteConfig.url,
    siteName: "FlowRight Demo by Armatir",
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "FlowRight Plumbing & HVAC website demo by Armatir"
      }
    ],
    locale: "en_CA",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [`${siteConfig.url}/twitter-image`]
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppPromoBar />
        <SiteHeader />
        <LocationCtaBar />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
