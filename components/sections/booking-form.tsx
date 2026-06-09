"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { Location } from "@/data/locations";
import type { Service } from "@/data/services";
import {
  bookingSchema,
  createBookingReference,
  preferredWindows,
  urgencyOptions,
  type BookingFormValues
} from "@/lib/booking";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-1 text-sm font-bold text-flow-red">{message}</p>;
}

export function BookingForm({ locations, services }: { locations: Location[]; services: Service[] }) {
  const [submitted, setSubmitted] = useState(false);
  const reference = createBookingReference();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
    watch
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      urgency: "same-day",
      preferredWindow: "",
      service: "",
      city: ""
    }
  });

  const urgency = watch("urgency");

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
        <h2 className="mt-6 font-display text-4xl font-black text-flow-navy">Request received</h2>
        <p className="mt-3 text-lg font-bold text-flow-navy">Reference: {reference}</p>
        <p className="mt-4 leading-7 text-slate-700">
          A service coordinator would contact you shortly in a real implementation. For this portfolio demo, no request has been sent.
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
          Start another request
        </Button>
      </div>
    );
  }

  return (
    <form className="rounded-lg border border-slate-200 bg-white p-5 shadow-xl shadow-slate-950/10 sm:p-8" onSubmit={handleSubmit(onSubmit)}>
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
          <Input id="phone" autoComplete="tel" aria-invalid={Boolean(errors.phone)} inputMode="tel" {...register("phone")} />
          <FieldError message={errors.phone?.message} />
        </div>
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="email">
            Email
          </label>
          <Input id="email" autoComplete="email" aria-invalid={Boolean(errors.email)} type="email" {...register("email")} />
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
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="service">
            Service category
          </label>
          <Select id="service" aria-invalid={Boolean(errors.service)} {...register("service")}>
            <option value="">Choose service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </Select>
          <FieldError message={errors.service?.message} />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-extrabold text-flow-navy">Urgency</legend>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {urgencyOptions.map((option) => (
            <label
              key={option.value}
              className={cn(
                "cursor-pointer rounded-lg border p-4 transition",
                urgency === option.value ? "border-flow-blue bg-cyan-50" : "border-slate-200 bg-white hover:border-flow-blue"
              )}
            >
              <input className="sr-only" type="radio" value={option.value} {...register("urgency")} />
              <span className="block font-black text-flow-navy">{option.label}</span>
              <span className="mt-2 block text-sm leading-5 text-slate-600">{option.description}</span>
            </label>
          ))}
        </div>
        <FieldError message={errors.urgency?.message} />
      </fieldset>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="preferredWindow">
            Preferred time window
          </label>
          <Select id="preferredWindow" aria-invalid={Boolean(errors.preferredWindow)} {...register("preferredWindow")}>
            <option value="">Choose time</option>
            {preferredWindows.map((window) => (
              <option key={window.value} value={window.value}>
                {window.label}
              </option>
            ))}
          </Select>
          <FieldError message={errors.preferredWindow?.message} />
        </div>
        <div>
          <label className="text-sm font-extrabold text-flow-navy" htmlFor="postalCode">
            Postal code
          </label>
          <Input id="postalCode" autoComplete="postal-code" {...register("postalCode")} />
        </div>
      </div>

      <div className="mt-5">
        <label className="text-sm font-extrabold text-flow-navy" htmlFor="address">
          Address
        </label>
        <Input id="address" autoComplete="street-address" {...register("address")} />
      </div>

      <div className="mt-5">
        <label className="text-sm font-extrabold text-flow-navy" htmlFor="notes">
          Issue description
        </label>
        <Textarea id="notes" aria-invalid={Boolean(errors.notes)} {...register("notes")} />
        <FieldError message={errors.notes?.message} />
      </div>

      <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold leading-6 text-slate-500">Demo only. No request will be sent or stored.</p>
        <Button disabled={isSubmitting} type="submit" variant="danger">
          {isSubmitting ? "Submitting..." : "Request Service"}
        </Button>
      </div>
    </form>
  );
}
