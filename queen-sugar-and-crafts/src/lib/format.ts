import { siteConfig } from "@/data/site";

const priceFormatter = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return priceFormatter.format(amount);
}

/** Pads to two digits. */
const p2 = (n: number) => String(n).padStart(2, "0");

/** Local calendar date as yyyy-mm-dd. Never uses toISOString (which shifts days across timezones). */
export function toDateString(d: Date): string {
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
}

/** Parses yyyy-mm-dd as a local calendar date. Returns undefined when invalid. */
export function parseDateString(value: string | undefined): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) {
    return undefined;
  }
  return date;
}

/** Earliest allowed event date: today (local) plus `days`. */
export function minEventDate(days: number, now: Date = new Date()): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
}

export function isAtLeastLeadTime(value: string, days: number, now: Date = new Date()): boolean {
  const date = parseDateString(value);
  if (!date) return false;
  return date.getTime() >= minEventDate(days, now).getTime();
}

export function formatLongDate(value: string | undefined): string {
  const date = parseDateString(value);
  if (!date) return "";
  return new Intl.DateTimeFormat(siteConfig.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatShortDate(value: string | undefined): string {
  const date = parseDateString(value);
  if (!date) return "";
  return new Intl.DateTimeFormat(siteConfig.locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

/** "From £85 · Serves 14-18", or "Price on request" when neither is set. */
export function priceLine(item: { startingPrice?: number; servings?: string }): string {
  const parts: string[] = [];
  if (item.startingPrice !== undefined) parts.push(`From ${formatPrice(item.startingPrice)}`);
  if (item.servings) parts.push(item.servings);
  return parts.length ? parts.join(" · ") : "Price on request";
}
