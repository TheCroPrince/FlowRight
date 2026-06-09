import { z } from "zod";

export const urgencyOptions = [
  {
    value: "emergency",
    label: "Emergency",
    description: "Active leak, no heat, sewer backup, or urgent water issue"
  },
  {
    value: "same-day",
    label: "Same-day",
    description: "Needs attention today, but is not currently dangerous"
  },
  {
    value: "scheduled",
    label: "Scheduled",
    description: "Inspection, quote, maintenance, or planned work"
  }
] as const;

export const preferredWindows = [
  { value: "today", label: "Today" },
  { value: "tomorrow-morning", label: "Tomorrow morning" },
  { value: "tomorrow-afternoon", label: "Tomorrow afternoon" },
  { value: "this-week", label: "Later this week" }
] as const;

export const bookingSchema = z.object({
  firstName: z.string().min(2, "Enter your first name"),
  lastName: z.string().min(2, "Enter your last name"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .refine((value) => value.replace(/\D/g, "").length >= 10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email"),
  city: z.string().min(2, "Choose your city or service area"),
  service: z.string().min(1, "Choose a service"),
  urgency: z.enum(["emergency", "same-day", "scheduled"]),
  preferredWindow: z.string().min(1, "Choose a preferred time window"),
  address: z.string().optional(),
  postalCode: z.string().optional(),
  notes: z.string().max(1000, "Keep notes under 1000 characters").optional()
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

export function createBookingReference() {
  return "FR-2026-0148";
}
