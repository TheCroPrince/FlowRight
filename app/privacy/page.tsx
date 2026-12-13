import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy notes for the fictional FlowRight portfolio demo."
};

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Privacy"
        title="Demo privacy notice"
        description="FlowRight is fictional. This demo does not send, store, sell, or process real service requests."
      />
      <section className="bg-white py-16">
        <Container className="max-w-3xl">
          <h2 className="font-display text-3xl font-black text-flow-navy">Portfolio demo only</h2>
          <p className="mt-4 leading-7 text-slate-700">
            The booking form is simulated in the browser. It validates inputs and displays a demo confirmation state, but no email is sent and no customer data is stored by this implementation.
          </p>
          <h2 className="mt-10 font-display text-3xl font-black text-flow-navy">Service area maps</h2>
          <p className="mt-4 leading-7 text-slate-700">
            When you view a map, your browser requests map tiles from CARTO. CARTO receives your IP address,
            the site origin and the coordinates of the requested tiles to deliver the map. CARTO truncates
            IP addresses before storing request logs and keeps those logs for 30 days. See the{" "}
            <a href="https://carto.com/legal/basemap-terms/" className="text-flow-blue underline">
              CARTO Basemaps terms
            </a>{" "}
            for details.
          </p>
          <h2 className="mt-10 font-display text-3xl font-black text-flow-navy">Future production use</h2>
          <p className="mt-4 leading-7 text-slate-700">
            A real client version would need a production privacy policy covering analytics, form processing, CRM integrations, retention, and consent.
          </p>
        </Container>
      </section>
    </main>
  );
}
