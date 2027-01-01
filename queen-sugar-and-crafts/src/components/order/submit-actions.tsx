"use client";

import { useState } from "react";
import { Loader2, Mail, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formspreeEndpoint, whatsappNumber } from "@/lib/env";
import { buildWhatsAppUrl, type FormspreePayload } from "@/lib/order-message";
import { openWhatsApp, postToFormspree } from "@/lib/submit";

export interface PreparedSubmission {
  /** WhatsApp-formatted message (with *bold* labels). */
  message: string;
  /** Flat JSON body for Formspree. */
  payload: FormspreePayload;
}

interface SubmitActionsProps {
  /**
   * Validates and builds the data. Must be synchronous so `window.open` still runs inside the
   * click event (popup blockers). Return null when the data is invalid.
   */
  prepare: () => PreparedSubmission | null;
  onWhatsAppOpened?: () => void;
  onEmailSent: () => void;
  successMessage?: string;
  /** Show the WhatsApp button. The contact form is email-only. */
  showWhatsApp?: boolean;
  /** Label for the email button. */
  emailLabel?: string;
}

export function SubmitActions({
  prepare,
  onWhatsAppOpened,
  onEmailSent,
  successMessage = "Thank you! Your inquiry has been sent.",
  showWhatsApp = true,
  emailLabel = "Submit via Email Form",
}: SubmitActionsProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function sendWhatsApp() {
    if (!whatsappNumber) return;
    const data = prepare();
    if (!data) return;
    setError(null);
    openWhatsApp(buildWhatsAppUrl(whatsappNumber, data.message));
    onWhatsAppOpened?.();
  }

  async function sendEmail() {
    if (!formspreeEndpoint || pending) return;
    const data = prepare();
    if (!data) return;
    setError(null);
    setPending(true);
    const result = await postToFormspree(formspreeEndpoint, data.payload);
    setPending(false);
    if (result.ok) {
      toast.success(successMessage);
      onEmailSent();
    } else {
      setError(result.message);
    }
  }

  return (
    <div className="space-y-3">
      {showWhatsApp ? (
        <>
          <Button size="lg" className="w-full" onClick={sendWhatsApp} disabled={!whatsappNumber || pending}>
            <MessageCircle className="h-5 w-5" aria-hidden /> Send via WhatsApp
          </Button>
          {!whatsappNumber ? (
            <p className="text-xs text-foreground/70">
              WhatsApp is not set up yet.{formspreeEndpoint ? " Please use the email form." : ""}
            </p>
          ) : null}
        </>
      ) : null}

      <Button
        variant={showWhatsApp ? "secondary" : "primary"}
        size="lg"
        className="w-full"
        onClick={sendEmail}
        disabled={!formspreeEndpoint || pending}
        aria-busy={pending}
      >
        {pending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Mail className="h-5 w-5" aria-hidden />}
        {pending ? "Sending…" : emailLabel}
      </Button>
      {!formspreeEndpoint ? (
        <p className="text-xs text-foreground/70">
          The email form is not set up yet.{showWhatsApp ? " Please use WhatsApp." : ""}
        </p>
      ) : null}

      {error ? (
        <div role="alert" className="rounded-xl border border-red-800/30 bg-red-50 p-3 text-sm text-red-900">
          <p className="font-medium">We could not send your inquiry.</p>
          <p className="mt-1">{error}</p>
          <p className="mt-1">
            Your details are saved. Try again{showWhatsApp ? ", or send them via WhatsApp" : " in a moment"}.
          </p>
        </div>
      ) : null}
    </div>
  );
}
