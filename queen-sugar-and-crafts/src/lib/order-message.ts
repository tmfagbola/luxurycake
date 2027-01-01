import { siteConfig } from "@/data/site";
import {
  ALLERGIES,
  BUDGETS,
  CONTACT_METHODS,
  CONTACT_TOPICS,
  FILLINGS,
  FINISHES,
  OCCASIONS,
  SIZES,
  SPONGES,
  labelOf,
} from "@/data/order-options";
import type { CatalogItem } from "@/types/catalog";
import { formatLongDate, formatPrice, formatShortDate } from "@/lib/format";
import type { ContactMessage, InquiryOrder } from "@/lib/schemas";

export type Line = readonly [label: string, value: string];

/** Hard cap so the wa.me URL stays within practical browser limits. */
const MAX_NOTES_IN_MESSAGE = 1500;

function sizeText(order: InquiryOrder): string {
  const size = SIZES.find((s) => s.id === order.size);
  return size ? `${size.label} (${size.servings.toLowerCase()})` : "";
}

function referenceText(item: CatalogItem | undefined): string {
  if (!item) return "";
  return item.startingPrice !== undefined
    ? `${item.title} (from ${formatPrice(item.startingPrice)})`
    : item.title;
}

function fulfilmentText(order: InquiryOrder): string {
  if (order.fulfilment === "delivery") {
    return order.address ? `Delivery to ${order.address}` : "Delivery";
  }
  return "Pickup";
}

function allergyText(order: Pick<InquiryOrder, "allergies" | "allergyOther">): string {
  const picked = order.allergies.map((id) => labelOf(ALLERGIES, id));
  if (order.allergyOther.trim()) picked.push(order.allergyOther.trim());
  return picked.join(", ");
}

/** Ordered label/value pairs. Empty values are removed by the callers. */
export function orderLines(order: InquiryOrder, item: CatalogItem | undefined): Line[] {
  const lines: Line[] = [
    ["Occasion", labelOf(OCCASIONS, order.occasion)],
    ["Date", formatLongDate(order.eventDate)],
    ["Size", sizeText(order)],
    ["Sponge", labelOf(SPONGES, order.sponge)],
    ["Filling", labelOf(FILLINGS, order.filling)],
    ["Finish", labelOf(FINISHES, order.finish)],
    ["Message on cake", order.cakeMessage.trim()],
    ["Allergies / dietary", allergyText(order)],
    ["Budget", labelOf(BUDGETS, order.budget)],
    ["Reference design", referenceText(item)],
    ["Reference links", order.referenceLinks.join(", ")],
    ["Delivery or pickup", fulfilmentText(order)],
    ["Notes", order.notes.trim().slice(0, MAX_NOTES_IN_MESSAGE)],
  ];
  return lines.filter(([, v]) => v.length > 0);
}

export function contactLines(order: Pick<InquiryOrder, "name" | "email" | "phone" | "preferredContact">): Line[] {
  const lines: Line[] = [
    ["Name", order.name],
    ["Email", order.email],
    ["Phone", order.phone],
    ["Preferred contact", labelOf(CONTACT_METHODS, order.preferredContact)],
  ];
  return lines.filter(([, v]) => v.length > 0);
}

/** WhatsApp message with *bold* labels. */
export function buildOrderMessage(order: InquiryOrder, item: CatalogItem | undefined): string {
  const body = orderLines(order, item).map(([l, v]) => `*${l}:* ${v}`);
  const contact = contactLines(order).map(([l, v]) => `*${l}:* ${v}`);
  return [
    `*New Order Inquiry: ${siteConfig.name}*`,
    "",
    ...body,
    "",
    ...contact,
  ].join("\n");
}

export function buildContactMessage(msg: ContactMessage): string {
  const lines = contactLines({ ...msg, preferredContact: undefined }).map(([l, v]) => `*${l}:* ${v}`);
  return [
    `*New Contact Message: ${siteConfig.name}*`,
    `*Topic:* ${labelOf(CONTACT_TOPICS, msg.topic)}`,
    "",
    msg.message.trim(),
    "",
    ...lines,
  ].join("\n");
}

export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Same text without WhatsApp bold markers, for the email body. */
export function stripWhatsAppMarkup(message: string): string {
  return message.replace(/\*([^*\n]+)\*/g, "$1");
}

export type FormspreePayload = Record<string, string>;

/** Wording recorded with each submission as proof of what the customer agreed to. */
export const ORDER_CONSENT_RECORD =
  "Agreed to the Privacy Notice, to use of allergy and dietary information, and that this is an enquiry, not a confirmed order";
export const CONTACT_CONSENT_RECORD = "Agreed to the Privacy Notice";

export function buildFormspreePayload(
  order: InquiryOrder,
  item: CatalogItem | undefined,
  now: Date = new Date(),
): FormspreePayload {
  const payload: FormspreePayload = {
    _subject: `New cake inquiry: ${labelOf(OCCASIONS, order.occasion)}, ${formatShortDate(order.eventDate)}`,
    occasion: labelOf(OCCASIONS, order.occasion),
    eventDate: formatLongDate(order.eventDate),
    size: sizeText(order),
    sponge: labelOf(SPONGES, order.sponge),
    filling: labelOf(FILLINGS, order.filling),
    finish: labelOf(FINISHES, order.finish),
    cakeMessage: order.cakeMessage.trim(),
    allergies: allergyText(order),
    budget: labelOf(BUDGETS, order.budget),
    referenceItem: referenceText(item),
    referenceLinks: order.referenceLinks.join(", "),
    fulfilment: order.fulfilment === "delivery" ? "Delivery" : "Pickup",
    address: order.fulfilment === "delivery" ? order.address : "",
    notes: order.notes.trim(),
    name: order.name,
    email: order.email,
    phone: order.phone,
    preferredContact: labelOf(CONTACT_METHODS, order.preferredContact),
    message: stripWhatsAppMarkup(buildOrderMessage(order, item)),
    consent: ORDER_CONSENT_RECORD,
    consentedAt: now.toISOString(),
    _gotcha: "",
  };
  if (order.email) payload._replyto = order.email;
  return payload;
}

export function buildContactPayload(msg: ContactMessage, now: Date = new Date()): FormspreePayload {
  const payload: FormspreePayload = {
    _subject: `${labelOf(CONTACT_TOPICS, msg.topic)}: message from ${msg.name}`,
    topic: labelOf(CONTACT_TOPICS, msg.topic),
    name: msg.name,
    email: msg.email,
    phone: msg.phone,
    message: msg.message.trim(),
    consent: CONTACT_CONSENT_RECORD,
    consentedAt: now.toISOString(),
    _gotcha: "",
  };
  if (msg.email) payload._replyto = msg.email;
  return payload;
}
