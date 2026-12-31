import type { FormspreePayload } from "@/lib/order-message";

export type SubmitResult = { ok: true } | { ok: false; message: string };

const TIMEOUT_MS = 15_000;
const GENERIC_ERROR = "Something went wrong. Please try again or use WhatsApp.";

export async function postToFormspree(
  endpoint: string,
  payload: FormspreePayload,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (res.ok) return { ok: true };
    const data: unknown = await res.json().catch(() => null);
    const errors =
      typeof data === "object" && data !== null && "errors" in data && Array.isArray(data.errors)
        ? data.errors
            .map((e: unknown) =>
              typeof e === "object" && e !== null && "message" in e ? String(e.message) : "",
            )
            .filter(Boolean)
        : [];
    return { ok: false, message: errors.length ? errors.join(", ") : GENERIC_ERROR };
  } catch (err) {
    const aborted = err instanceof DOMException && err.name === "AbortError";
    return {
      ok: false,
      message: aborted
        ? "The request timed out. Please try again or use WhatsApp."
        : "Could not reach the server. Check your connection, or use WhatsApp.",
    };
  } finally {
    clearTimeout(timer);
  }
}

/** Opens WhatsApp in a new tab. Must be called synchronously from a click handler. */
export function openWhatsApp(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}
