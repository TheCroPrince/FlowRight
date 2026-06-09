import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  const footerLinks = [
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Coupons", href: "/coupons" },
    { label: "Financing", href: "/financing" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" }
  ];

  return (
    <footer className="bg-flow-navy py-12 text-white">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-black uppercase">{siteConfig.shortName}</p>
          <p className="mt-3 max-w-xl text-blue-100">{siteConfig.tagline}</p>
          <div className="mt-6 grid gap-2 text-sm font-bold text-blue-50">
            <a className="flex items-center gap-2 hover:text-flow-cyan" href={siteConfig.phoneHref}>
              <Phone aria-hidden="true" className="h-4 w-4" />
              {siteConfig.phoneDisplay}
            </a>
            <p className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="h-4 w-4 text-flow-cyan" />
              {siteConfig.serviceAreaLabel}
            </p>
          </div>
        </div>
        <div>
          <nav className="grid grid-cols-2 gap-3 text-sm font-extrabold sm:grid-cols-3" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <Link key={link.href} className="hover:text-flow-cyan" href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="mt-8 rounded-lg border border-white/15 bg-white/8 p-4 text-sm leading-6 text-blue-50">
            {siteConfig.demoDisclaimer}
          </p>
        </div>
      </Container>
    </footer>
  );
}
