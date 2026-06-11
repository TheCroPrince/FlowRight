import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact information for the fictional FlowRight portfolio demo."
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Talk with the FlowRight service desk"
        description="Use the demo phone and email below, or start a simulated online service request."
      />
      <section className="bg-white py-16">
        <Container className="grid gap-5 md:grid-cols-3">
          <a className="rounded-lg border border-slate-200 bg-flow-cloud p-6 text-flow-navy hover:border-flow-blue" href={siteConfig.phoneHref}>
            <Phone aria-hidden="true" className="h-7 w-7 text-flow-blue" />
            <p className="mt-5 text-sm font-black uppercase text-slate-500">Demo phone</p>
            <p className="mt-1 text-2xl font-black">{siteConfig.phoneDisplay}</p>
          </a>
          <a className="rounded-lg border border-slate-200 bg-flow-cloud p-6 text-flow-navy hover:border-flow-blue" href={`mailto:${siteConfig.email}`}>
            <Mail aria-hidden="true" className="h-7 w-7 text-flow-blue" />
            <p className="mt-5 text-sm font-black uppercase text-slate-500">Demo email</p>
            <p className="mt-1 text-2xl font-black">{siteConfig.email}</p>
          </a>
          <div className="rounded-lg border border-slate-200 bg-flow-navy p-6 text-white">
            <p className="text-sm font-black uppercase text-flow-cyan">Online</p>
            <p className="mt-1 text-2xl font-black">Schedule in minutes</p>
            <Button className="mt-5" href="/book" variant="danger">
              Schedule Online
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
