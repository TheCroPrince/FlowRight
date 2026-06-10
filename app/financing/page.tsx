import type { Metadata } from "next";
import { AlertTriangle, ArrowRight, CheckCircle2, Leaf, Wallet, Wrench } from "lucide-react";
import {
  financingFaq,
  financingPlans,
  financingRequirements,
  financingSteps,
  financingUseCases,
  type FinancingUseCase
} from "@/data/financing";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { breadcrumbJsonLd, faqPageJsonLd, serializeJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Financing",
  description:
    "Demo financing for fictional FlowRight: what financing covers, when it makes sense (emergencies, replacements, upgrades), typical requirements, and how the process works."
};

const useCaseIcons: Record<FinancingUseCase["icon"], typeof AlertTriangle> = {
  alert: AlertTriangle,
  wrench: Wrench,
  leaf: Leaf,
  wallet: Wallet
};

export default function FinancingPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            faqPageJsonLd(financingFaq),
            breadcrumbJsonLd([
              { name: "Home", item: "/" },
              { name: "Financing", item: "/financing" }
            ])
          ])
        }}
      />
      <PageHero
        eyebrow="Financing"
        title="Flexible payment options for repairs and upgrades"
        description="Home systems rarely break down at a convenient time. FlowRight financing helps you approve essential plumbing and HVAC work now and spread the cost into manageable payments."
      />

      {/* Intro + primary CTA */}
      <section className="bg-white py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-black uppercase text-flow-blue">What financing means</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy">
              Approve the right repair without the upfront strain
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Financing lets you pay for a repair or installation over time instead of all at once. Through a lending partner, an
              approved amount covers the work today, and you repay it in fixed monthly payments on a plan that fits your budget -
              from interest-free short terms to longer low-payment options.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/financing/apply" variant="danger">
                Apply Now
              </Button>
              <Button href="/book" variant="outline">
                Book service first
              </Button>
            </div>
          </div>
          <div className="rounded-lg bg-flow-navy p-8 text-white shadow-xl shadow-slate-950/20">
            <p className="font-black uppercase text-flow-cyan">Demo financing</p>
            <h3 className="mt-3 font-display text-3xl font-black">Make the right repair manageable</h3>
            <ul className="mt-5 grid gap-3 text-sm font-semibold text-blue-50">
              <li className="flex items-center gap-3">
                <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-flow-cyan" /> Options for a range of budgets and credit
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-flow-cyan" /> Same-day decisions for emergencies
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-flow-cyan" /> No penalty for paying off early
              </li>
            </ul>
            <p className="mt-6 text-xs leading-5 text-blue-200">
              Financing shown for demo purposes and would be subject to approval in a real implementation.
            </p>
          </div>
        </Container>
      </section>

      {/* When financing makes sense */}
      <section className="bg-flow-cloud py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="font-black uppercase text-flow-blue">When it makes sense</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">
              Good moments to use financing
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {financingUseCases.map((useCase, index) => {
              const Icon = useCaseIcons[useCase.icon];
              return (
                <Reveal key={useCase.title} delay={index * 0.04} className="h-full">
                  <article className="flex h-full gap-4 rounded-lg border border-slate-200 bg-white p-6">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-flow-blue/10 text-flow-blue">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-xl font-black text-flow-navy">{useCase.title}</h3>
                      <p className="mt-2 leading-7 text-slate-700">{useCase.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Plans */}
      <section className="bg-white py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="font-black uppercase text-flow-blue">Plan options</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">
              Choose a structure that fits
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {financingPlans.map((plan) => (
              <article
                key={plan.name}
                className={
                  plan.popular
                    ? "relative flex h-full flex-col rounded-lg border-2 border-flow-blue bg-white p-6 shadow-xl shadow-blue-900/10"
                    : "relative flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/5"
                }
              >
                {plan.popular ? (
                  <span className="absolute -top-3 left-6 rounded-full bg-flow-blue px-3 py-1 text-xs font-black uppercase text-white">
                    Most popular
                  </span>
                ) : null}
                <p className="text-xs font-black uppercase tracking-wide text-flow-blue">{plan.highlight}</p>
                <h3 className="mt-2 font-display text-2xl font-black text-flow-navy">{plan.name}</h3>
                <p className="mt-3 leading-7 text-slate-600">{plan.description}</p>
                <p className="mt-auto pt-5 text-sm font-bold text-slate-500">
                  <span className="text-flow-navy">Best for:</span> {plan.bestFor}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm font-semibold text-slate-500">
            Rates, terms, and promotional periods shown for demo purposes only.
          </p>
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-flow-navy py-20 text-white">
        <Container>
          <div className="max-w-3xl">
            <p className="font-black uppercase text-flow-cyan">How it works</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">Four simple steps</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {financingSteps.map((step, index) => (
              <div key={step.title} className="rounded-lg border border-white/15 bg-white/5 p-6">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-flow-cyan font-display text-xl font-black text-flow-navy">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-xl font-black">{step.title}</h3>
                <p className="mt-2 leading-7 text-blue-100">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Requirements + CTA */}
      <section className="bg-white py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="font-black uppercase text-flow-blue">Before you apply</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy">Typical requirements</h2>
            <ul className="mt-6 grid gap-3">
              {financingRequirements.map((requirement) => (
                <li key={requirement} className="flex items-start gap-3 leading-7 text-slate-700">
                  <CheckCircle2 aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-flow-cyan" />
                  {requirement}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-flow-cloud p-8">
            <h3 className="font-display text-3xl font-black text-flow-navy">Ready to see your options?</h3>
            <p className="mt-3 leading-7 text-slate-700">
              Start a quick pre-qualification. The simulated flow validates your details and returns a reference number - nothing is
              submitted or credit-checked.
            </p>
            <Button className="mt-6" href="/financing/apply" variant="danger">
              Apply Now
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      <FaqAccordion eyebrow="Financing FAQ" title="Common financing questions" items={financingFaq} />
    </main>
  );
}
