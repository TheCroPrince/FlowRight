import { Smartphone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";

export function AppPromoBar() {
  return (
    <section className="border-b border-cyan-100 bg-flow-cloud text-flow-navy">
      <Container className="flex min-h-11 items-center justify-between gap-3 py-2 text-sm">
        <p className="flex items-center gap-2 font-bold">
          <Smartphone aria-hidden="true" className="h-4 w-4 text-flow-blue" />
          <span>{siteConfig.appPromo.headline}</span>
          <span className="hidden font-semibold text-slate-600 md:inline">{siteConfig.appPromo.subtext}</span>
        </p>
        <a className="text-xs font-extrabold uppercase text-flow-blue hover:text-flow-navy" href="#app">
          {siteConfig.appPromo.buttonLabel}
        </a>
      </Container>
    </section>
  );
}
