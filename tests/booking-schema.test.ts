import { describe, expect, it } from "vitest";
import { bookingSchema, createBookingReference } from "../lib/booking";

const validBooking = {
  firstName: "Maya",
  lastName: "Singh",
  phone: "4035550148",
  email: "maya@example.com",
  city: "Calgary",
  service: "emergency-plumbing",
  urgency: "emergency",
  preferredWindow: "today",
  address: "100 Demo Street NW",
  postalCode: "T2P 0A1",
  notes: "Active leak below the kitchen sink."
};

describe("bookingSchema", () => {
  it("accepts a complete demo service request", () => {
    expect(bookingSchema.safeParse(validBooking).success).toBe(true);
  });

  it("rejects missing contact details and service choices", () => {
    const result = bookingSchema.safeParse({
      ...validBooking,
      firstName: "",
      phone: "123",
      email: "not-an-email",
      service: "",
      preferredWindow: ""
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((issue) => issue.path.join("."));
      expect(fields).toEqual(
        expect.arrayContaining(["firstName", "phone", "email", "service", "preferredWindow"])
      );
    }
  });
});

describe("createBookingReference", () => {
  it("returns the fixed portfolio-demo reference number", () => {
    expect(createBookingReference()).toBe("FR-2026-0148");
  });
});
