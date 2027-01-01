/**
 * NEXT_PUBLIC_* variables must be read as literal `process.env.NEXT_PUBLIC_X`
 * so Next.js can inline them at build time. Changing them on Vercel needs a redeploy.
 */

export function parseWhatsAppNumber(raw: string | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/[\s+()-]/g, "");
  return /^\d{8,15}$/.test(digits) ? digits : null;
}

export function parseFormspreeEndpoint(raw: string | undefined): string | null {
  if (!raw) return null;
  const value = raw.trim();
  try {
    const url = new URL(value);
    const valid = url.protocol === "https:" && url.hostname === "formspree.io" && url.pathname.length > 1;
    // The example value from .env.example is not a real form.
    return valid && !value.endsWith("your_form_id") ? value : null;
  } catch {
    return null;
  }
}

export const whatsappNumber = parseWhatsAppNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
export const formspreeEndpoint = parseFormspreeEndpoint(
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT,
);

if (process.env.NODE_ENV !== "production") {
  if (!whatsappNumber) {
    console.warn("[env] NEXT_PUBLIC_WHATSAPP_NUMBER is missing or invalid. WhatsApp buttons are disabled.");
  }
  if (!formspreeEndpoint) {
    console.warn("[env] NEXT_PUBLIC_FORMSPREE_ENDPOINT is missing or invalid. Email form buttons are disabled.");
  }
}
