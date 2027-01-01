import { describe, expect, it } from "vitest";
import { isAtLeastLeadTime, toDateString } from "./format";
import { contactSchema, stepDeliverySchema, stepDetailsSchema } from "./schemas";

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
    expect(contactSchema.safeParse({ name: "Amara", email: "a@b.co", phone: "", topic: "question", message: "Hello there", consent: true }).success).toBe(true));
  it("needs a contact method", () =>
    expect(contactSchema.safeParse({ name: "Amara", email: "", phone: "", topic: "question", message: "Hello there", consent: true }).success).toBe(false));
});

import { priceLine } from "./format";
import { buildOrderMessage } from "./order-message";
import { getItem } from "@/data/catalog";

describe("items without a price", () => {
  it("says price on request", () => expect(priceLine({})).toBe("Price on request"));
  it("shows price and servings when set", () =>
    expect(priceLine({ startingPrice: 85, servings: "Serves 14-18" })).toBe("From £85 · Serves 14-18"));
  it("omits the price from the order message", () => {
    const item = getItem("gold-leaf-celebration");
    const msg = buildOrderMessage(
      {
        occasion: "birthday", eventDate: "2030-06-14", size: "8-round", sponge: "vanilla", filling: "raspberry-jam",
        finish: "buttercream", referenceItemId: item?.id, referenceLinks: [], notes: "", cakeMessage: "", allergies: [], allergyOther: "", fulfilment: "pickup",
        address: "", name: "Amara", email: "a@b.co", phone: "",
      },
      item,
    );
    expect(msg).toContain("*Reference design:* Gold Leaf Celebration\n");
  });
});

describe("stepDetailsSchema", () => {
  const ok = { cakeMessage: "Happy Birthday", allergies: ["nuts"], allergyOther: "", budget: "50-100" };
  it("accepts valid details", () => expect(stepDetailsSchema.safeParse(ok).success).toBe(true));
  it("accepts no allergies and no budget", () =>
    expect(stepDetailsSchema.safeParse({ cakeMessage: "", allergies: [], allergyOther: "" }).success).toBe(true));
  it("rejects unknown allergies and long messages", () => {
    expect(stepDetailsSchema.safeParse({ ...ok, allergies: ["lava"] }).success).toBe(false);
    expect(stepDetailsSchema.safeParse({ ...ok, cakeMessage: "x".repeat(81) }).success).toBe(false);
  });
});

describe("contactSchema topic", () => {
  it("requires a topic", () =>
    expect(contactSchema.safeParse({ name: "Amara", email: "a@b.co", phone: "", message: "Hello there" }).success).toBe(false));
});

describe("consent", () => {
  const base = { name: "Amara", email: "a@b.co", phone: "", topic: "question", message: "Hello there" };
  it("is required on the contact form", () => {
    expect(contactSchema.safeParse({ ...base, consent: false }).success).toBe(false);
    expect(contactSchema.safeParse({ ...base, consent: true }).success).toBe(true);
  });
});
