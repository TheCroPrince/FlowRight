import type { Metadata } from "next";
import QRCode from "qrcode";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { AppPromoSection } from "@/components/sections/app-promo-section";
import { ArmatirBanner } from "@/components/sections/armatir-banner";
import { BlogHighlights } from "@/components/sections/blog-highlights";
import { CouponsBanner } from "@/components/sections/coupons-banner";
import { EmergencyStrip } from "@/components/sections/emergency-strip";
import { FAQ } from "@/components/sections/faq";
import { FinancingBanner } from "@/components/sections/financing-banner";
import { Hero } from "@/components/sections/hero";
import { ProofSection } from "@/components/sections/proof-section";
import { Reviews } from "@/components/sections/reviews";
import { ServiceArea } from "@/components/sections/service-area";
import { ServiceGrid } from "@/components/sections/service-grid";
import { ServiceSpotlights } from "@/components/sections/service-spotlights";
import { TrustIntro } from "@/components/sections/trust-intro";
import { siteConfig } from "@/data/site";
import { faqPageJsonLd, localBusinessJsonLd, serializeJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: {
    canonical: "/"
  }
};

export default async function HomePage() {
  const appQrSvg = await QRCode.toString(siteConfig.url, {
    type: "svg",
    margin: 0,
    color: { dark: "#101b3f", light: "#ffffff" }
  });

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd([localBusinessJsonLd(), faqPageJsonLd(siteConfig.faq)]) }}
      />
      <Hero appQrSvg={appQrSvg} />
      <EmergencyStrip />
      <TrustIntro />
      <ServiceGrid
        eyebrow="Our services"
        title="Plumbing and HVAC help when your home needs it most"
        description="Whether you are dealing with an urgent leak, a cold house, a clogged drain, or long-term maintenance planning, FlowRight keeps essential systems working safely and efficiently."
        services={services.filter((service) => service.featured)}
        variant="featured"
      />
      <ProofSection />
      <ServiceSpotlights />
      <CouponsBanner />
      <Reviews ratingLabel="Rated 4.9" reviews={testimonials} title="Customer reviews in Southern Alberta" />
      <ServiceArea locations={locations} />
      <FinancingBanner />
      <AppPromoSection />
      <BlogHighlights />
      <FAQ />
      <ArmatirBanner />
    </main>
  );
}
