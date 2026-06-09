import { ArrowRight, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CouponsBanner() {
  return (
    <section className="bg-white py-12">
      <Container>
        <div className="grid gap-6 rounded-lg border border-slate-200 bg-flow-cloud p-6 shadow-sm md:grid-cols-[auto_1fr_auto] md:items-center">
          <div className="grid h-14 w-14 place-items-center rounded-md bg-flow-red text-white">
            <DollarSign aria-hidden="true" className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm font-black uppercase text-flow-blue">Coupons</p>
            <h2 className="mt-1 font-display text-3xl font-black text-flow-navy">$55 off any plumbing, drain, or HVAC service</h2>
          </div>
          <Button href="/coupons" variant="danger">
            View Coupons
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
