import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { AppPromoBar } from "@/components/sections/app-promo-bar";
import { LocationCtaBar } from "@/components/sections/location-cta-bar";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - Calgary & Southern Alberta`,
    template: `%s - ${siteConfig.shortName}`
  },
  description: siteConfig.description,
  robots: {
    index: false,
    follow: false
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
