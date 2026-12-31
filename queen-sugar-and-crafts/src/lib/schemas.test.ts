import { describe, expect, it } from "vitest";
import { isAtLeastLeadTime, toDateString } from "./format";
import { contactSchema, stepDeliverySchema } from "./schemas";

describe("lead time", () => {
  const now = new Date(2030, 0, 10, 23, 30);
  it("rejects dates before the minimum", () => expect(isAtLeastLeadTime("2030-01-16", 7, now)).toBe(false));
  it("accepts exactly the minimum", () => expect(isAtLeastLeadTime("2030-01-17", 7, now)).toBe(true));
  it("rejects invalid dates", () => expect(isAtLeastLeadTime("2030-02-31", 7, now)).toBe(false));
  it("formats local dates without timezone shift", () => expect(toDateString(new Date(2030, 5, 1, 0, 5))).toBe("2030-06-01"));
});

const base = { fulfilment: "pickup", address: "", name: "Amara", email: "", phone: "" } as const;

describe("stepDeliverySchema", () => {
  it("needs an email or a phone", () => expect(stepDeliverySchema.safeParse(base).success).toBe(false));
  it("accepts a phone only", () =>
    expect(stepDeliverySchema.safeParse({ ...base, phone: "07123 456789" }).success).toBe(true));
  it("needs an address for delivery", () => {
    const r = stepDeliverySchema.safeParse({ ...base, fulfilment: "delivery", email: "a@b.co" });
    expect(r.success).toBe(false);
  });
  it("rejects a bad email", () =>
    expect(stepDeliverySchema.safeParse({ ...base, email: "nope" }).success).toBe(false));
});

describe("contactSchema", () => {
  it("accepts a valid message", () =>
    expect(contactSchema.safeParse({ name: "Amara", email: "a@b.co", phone: "", message: "Hello there" }).success).toBe(true));
  it("needs a contact method", () =>
    expect(contactSchema.safeParse({ name: "Amara", email: "", phone: "", message: "Hello there" }).success).toBe(false));
});
