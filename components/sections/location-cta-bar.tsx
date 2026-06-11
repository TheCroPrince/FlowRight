import { CalendarCheck, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function LocationCtaBar() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <Container className="flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
        <p className="flex items-center gap-2 text-sm font-black uppercase text-flow-navy">
          <MapPin aria-hidden="true" className="h-4 w-4 text-flow-red" />
          {siteConfig.serviceAreaLabel}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <Button href="/book" size="sm" variant="danger">
            <CalendarCheck aria-hidden="true" className="h-4 w-4" />
            Demo Request
          </Button>
          <Button href={siteConfig.phoneHref} size="sm" variant="secondary">
            <Phone aria-hidden="true" className="h-4 w-4" />
            Demo Call
          </Button>
        </div>
      </Container>
    </section>
  );
}
