import { z } from "zod";

export const financingAmounts = [
  { value: "under-1000", label: "Under $1,000" },
  { value: "1000-2500", label: "$1,000 - $2,500" },
  { value: "2500-5000", label: "$2,500 - $5,000" },
  { value: "5000-10000", label: "$5,000 - $10,000" },
  { value: "over-10000", label: "$10,000+" }
] as const;

export const financingReasons = [
  { value: "emergency", label: "Emergency repair" },
  { value: "furnace-ac", label: "Furnace or AC replacement" },
  { value: "water-heater", label: "Water heater" },
  { value: "plumbing", label: "Plumbing repair" },
  { value: "upgrade", label: "Planned upgrade / efficiency" },
  { value: "other", label: "Something else" }
] as const;

export const financingTerms = [
  { value: "12-month-0", label: "12 months (0% interest)" },
  { value: "24-month", label: "24 months" },
  { value: "36-month", label: "36 months" },
  { value: "48-60-month", label: "48-60 months" },
  { value: "unsure", label: "Not sure yet" }
] as const;

export const financingSchema = z.object({
  firstName: z.string().min(2, "Enter your first name"),
  lastName: z.string().min(2, "Enter your last name"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .refine((value) => value.replace(/\D/g, "").length >= 10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email"),
  city: z.string().min(2, "Choose your city or service area"),
  amount: z.string().min(1, "Choose an estimated amount"),
  reason: z.string().min(1, "Choose what financing is for"),
  term: z.string().min(1, "Choose a preferred term"),
  consent: z.boolean().refine((value) => value === true, "Please acknowledge this is a demo")
});

export type FinancingFormValues = z.infer<typeof financingSchema>;

export function createFinancingReference() {
  return "FR-FIN-2026-0148";
}
