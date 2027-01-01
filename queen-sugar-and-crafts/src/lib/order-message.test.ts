import { describe, expect, it } from "vitest";
import type { CatalogItem } from "@/types/catalog";
import {
  buildFormspreePayload,
  buildOrderMessage,
  buildWhatsAppUrl,
  stripWhatsAppMarkup,
} from "./order-message";
import type { InquiryOrder } from "./schemas";

const ref: CatalogItem = {
  id: "gilded-ivory-wedding", type: "image", title: "Gilded Ivory", description: "d", category: "wedding",
  startingPrice: 360, servings: "Serves 30-40", alt: "alt", aspect: "square", src: "/images/cakes/x.jpg",
};

const order: InquiryOrder = {
  occasion: "wedding",
  eventDate: "2030-06-14",
  size: "2-tier",
  sponge: "vanilla",
  filling: "raspberry-jam",
  finish: "fondant",
  referenceItemId: "gilded-ivory-wedding",
  cakeMessage: "Happy 40th Amara",
  allergies: ["nuts", "dairy"],
  allergyOther: "Mild shellfish allergy",
  budget: "200-400",
  referenceLinks: [],
  notes: "Gold leaf & pale pink flowers",
  fulfilment: "delivery",
  address: "12 High St, Leeds",
  name: "Amara",
  email: "amara@example.com",
  phone: "",
  preferredContact: "whatsapp",
};

describe("buildOrderMessage", () => {
  const msg = buildOrderMessage(order, ref);

  it("contains every selected detail", () => {
    for (const text of [
      "Wedding",
      "14 June 2030",
      "2-Tier",
      "Vanilla bean",
      "Raspberry jam",
      "Fondant",
      "Gilded Ivory (from £360)",
      "Delivery to 12 High St, Leeds",
      "Gold leaf & pale pink flowers",
      "Happy 40th Amara",
      "Tree nuts, Dairy / milk, Mild shellfish allergy",
      "£200 to £400",
      "Amara",
      "amara@example.com",
      "WhatsApp",
    ]) {
      expect(msg).toContain(text);
    }
  });

  it("omits cake message, allergies and budget when empty", () => {
    const bare = buildOrderMessage({ ...order, cakeMessage: "", allergies: [], allergyOther: "", budget: undefined }, undefined);
    for (const label of ["Message on cake", "Allergies", "Budget"]) expect(bare).not.toContain(label);
  });

  it("omits empty fields", () => {
    expect(msg).not.toContain("Phone");
    expect(msg).not.toContain("Reference links");
  });
});

describe("buildWhatsAppUrl", () => {
  it("URL-encodes the message", () => {
    const url = buildWhatsAppUrl("447123456789", "Hi & bye\nline 2");
    expect(url).toBe("https://wa.me/447123456789?text=Hi%20%26%20bye%0Aline%202");
  });
});

describe("buildFormspreePayload", () => {
  const payload = buildFormspreePayload(order, ref);
  it("has readable fields, reply-to and an empty honeypot", () => {
    expect(payload.occasion).toBe("Wedding");
    expect(payload.fulfilment).toBe("Delivery");
    expect(payload.address).toBe("12 High St, Leeds");
    expect(payload.cakeMessage).toBe("Happy 40th Amara");
    expect(payload.allergies).toBe("Tree nuts, Dairy / milk, Mild shellfish allergy");
    expect(payload.budget).toBe("£200 to £400");
    expect(payload._replyto).toBe("amara@example.com");
    expect(payload._gotcha).toBe("");
    expect(payload._subject).toContain("Wedding");
  });
  it("uses the same text as WhatsApp, without bold markers", () => {
    expect(payload.message).toBe(stripWhatsAppMarkup(buildOrderMessage(order, ref)));
    expect(payload.message).not.toContain("*");
  });
  it("records consent with a timestamp", () => {
    const at = new Date("2030-01-02T03:04:05.000Z");
    const p = buildFormspreePayload(order, ref, at);
    expect(p.consent).toContain("Privacy Notice");
    expect(p.consent).toContain("allergy");
    expect(p.consentedAt).toBe("2030-01-02T03:04:05.000Z");
  });
  it("skips _replyto without an email", () => {
    expect(buildFormspreePayload({ ...order, email: "", phone: "07123456789" }, undefined)._replyto).toBeUndefined();
  });
  it("blanks the address for pickup", () => {
    expect(buildFormspreePayload({ ...order, fulfilment: "pickup" }, undefined).address).toBe("");
  });
});
