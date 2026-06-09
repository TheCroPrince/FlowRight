import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function FinancingBanner() {
  return (
    <section className="bg-flow-navy py-14 text-white">
      <Container className="grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-center">
        <div className="grid h-14 w-14 place-items-center rounded-md bg-flow-gold text-flow-navy">
          <CreditCard aria-hidden="true" className="h-7 w-7" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-black">Special financing available</h2>
          <p className="mt-2 max-w-3xl text-blue-100">
            Flexible demo financing options make urgent repairs, replacements, and system upgrades easier to manage. Financing shown for demo purposes and would be subject to approval in a real implementation.
          </p>
        </div>
        <Button href="/financing" variant="light">
          Learn More
        </Button>
      </Container>
    </section>
  );
}
