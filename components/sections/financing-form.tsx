"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { Location } from "@/data/locations";
import {
  createFinancingReference,
  financingAmounts,
  financingReasons,
  financingSchema,
  financingTerms,
  type FinancingFormValues
} from "@/lib/financing";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-1 text-sm font-bold text-flow-red">{message}</p>;
}

export function FinancingForm({ locations }: { locations: Location[] }) {
  const [submitted, setSubmitted] = useState(false);
  const reference = createFinancingReference();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset
  } = useForm<FinancingFormValues>({
    resolver: zodResolver(financingSchema),
    defaultValues: {
      city: "",
      amount: "",
      reason: "",
      term: "",
      consent: false
    }
  });

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-cyan-200 bg-white p-8 shadow-xl shadow-slate-950/10">
        <div className="grid h-14 w-14 place-items-center rounded-md bg-cyan-50 text-flow-blue">
          <CheckCircle2 aria-hidden="true" className="h-8 w-8" />
        </div>
        <h2 className="mt-6 font-display text-4xl font-black text-flow-navy">Pre-qualification received</h2>
        <p className="mt-3 text-lg font-bold text-flow-navy">Reference: {reference}</p>
        <p className="mt-4 leading-7 text-slate-700">
          A financing coordinator would follow up with your options shortly in a real implementation. For this portfolio demo, no
          application has been submitted, stored, or credit-checked.
        </p>
        <Button
          className="mt-7"
          type="button"
          variant="secondary"
          onClick={() => {
            reset();
            setSubmitted(false);
          }}
        >
          Start another application
        </Button>
      </div>
    );
  }

  return (
    <form
      className="rounded-lg border border-slate-200 bg-white p-5 shadow-xl shadow-slate-950/10 sm:p-8"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="firstName">
            First name
          </label>
          <Input id="firstName" autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} {...register("firstName")} />
          <FieldError message={errors.firstName?.message} />
        </div>
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="lastName">
            Last name
          </label>
          <Input id="lastName" autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} {...register("lastName")} />
          <FieldError message={errors.lastName?.message} />
        </div>
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="phone">
            Phone
          </label>
          <Input id="phone" autoComplete="tel" inputMode="tel" aria-invalid={Boolean(errors.phone)} {...register("phone")} />
          <FieldError message={errors.phone?.message} />
        </div>
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="email">
            Email
          </label>
          <Input id="email" autoComplete="email" type="email" aria-invalid={Boolean(errors.email)} {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="city">
            City/community
          </label>
          <Select id="city" aria-invalid={Boolean(errors.city)} {...register("city")}>
            <option value="">Choose area</option>
            {locations.map((location) => (
              <option key={location.slug} value={location.name}>
                {location.name}
              </option>
            ))}
          </Select>
          <FieldError message={errors.city?.message} />
        </div>
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="amount">
            Estimated amount
          </label>
          <Select id="amount" aria-invalid={Boolean(errors.amount)} {...register("amount")}>
            <option value="">Choose amount</option>
            {financingAmounts.map((amount) => (
              <option key={amount.value} value={amount.value}>
                {amount.label}
              </option>
            ))}
          </Select>
          <FieldError message={errors.amount?.message} />
        </div>
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="reason">
            What is it for?
          </label>
          <Select id="reason" aria-invalid={Boolean(errors.reason)} {...register("reason")}>
            <option value="">Choose a category</option>
            {financingReasons.map((reason) => (
              <option key={reason.value} value={reason.value}>
                {reason.label}
              </option>
            ))}
          </Select>
          <FieldError message={errors.reason?.message} />
        </div>
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="term">
            Preferred term
          </label>
          <Select id="term" aria-invalid={Boolean(errors.term)} {...register("term")}>
            <option value="">Choose a term</option>
            {financingTerms.map((term) => (
              <option key={term.value} value={term.value}>
                {term.label}
              </option>
            ))}
          </Select>
          <FieldError message={errors.term?.message} />
        </div>
      </div>

      <label className="mt-6 flex items-start gap-3 rounded-lg border border-slate-200 bg-flow-cloud p-4">
        <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-flow-blue" {...register("consent")} />
        <span className="text-sm font-semibold leading-6 text-slate-600">
          I understand FlowRight is a fictional demo and that no application will be submitted, stored, or credit-checked.
        </span>
      </label>
      <FieldError message={errors.consent?.message} />

      <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold leading-6 text-slate-500">Demo only. No application will be submitted or stored.</p>
        <Button disabled={isSubmitting} type="submit" variant="danger">
          {isSubmitting ? "Submitting..." : "Apply Now"}
        </Button>
      </div>
    </form>
  );
}
