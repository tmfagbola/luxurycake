"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/dialog";
import { getItem } from "@/data/catalog";
import { buildFormspreePayload, buildOrderMessage } from "@/lib/order-message";
import { inquirySchema } from "@/lib/schemas";
import { REVIEW_STEP, useOrderStore } from "@/store/order-store";
import { ConsentCheckbox, PrivacyLink } from "./consent-checkbox";
import { Confirmation } from "./confirmation";
import { OrderSummary } from "./order-summary";
import { StepDetails } from "./step-details";
import { StepDeliveryContact } from "./step-delivery-contact";
import { StepInspiration } from "./step-inspiration";
import { StepOccasion, STEP_FORM_ID } from "./step-occasion";
import { StepSizeFlavor } from "./step-size-flavor";
import { Stepper, STEP_TITLES } from "./stepper";
import { SubmitActions, type PreparedSubmission } from "./submit-actions";

export function OrderDrawer() {
  const isOpen = useOrderStore((s) => s.isOpen);
  const step = useOrderStore((s) => s.step);
  const status = useOrderStore((s) => s.status);
  const completedVia = useOrderStore((s) => s.completedVia);
  const draft = useOrderStore((s) => s.draft);
  const { close, setStep, reset, completeEmail, markWhatsAppSent } = useOrderStore.getState();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);

  // Move focus to the step heading when the step changes, so keyboard and screen reader users land at the top.
  useEffect(() => {
    if (isOpen) headingRef.current?.focus();
  }, [step, status, isOpen]);

  const parsed = inquirySchema.safeParse(draft);
  const done = status === "success";
  const title = done ? "Inquiry sent" : step === REVIEW_STEP ? "Review your order" : STEP_TITLES[step];

  function prepare(): PreparedSubmission | null {
    if (!parsed.success) return null;
    if (!consent) {
      setConsentError(true);
      return null;
    }
    const item = getItem(parsed.data.referenceItemId);
    return {
      message: buildOrderMessage(parsed.data, item),
      payload: buildFormspreePayload(parsed.data, item),
    };
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && close()}>
      <SheetContent closeLabel="Close order form">
        <div className="border-b border-line px-6 pb-5 pt-6">
          <p className="text-xs uppercase tracking-[0.2em] text-accent-strong">
            {done ? "All done" : step === REVIEW_STEP ? "Final step" : `Step ${step + 1} of 5`}
          </p>
          <SheetTitle
            ref={headingRef}
            tabIndex={-1}
            className="mt-1 pr-10 font-serif text-2xl focus:outline-none"
          >
            {title}
          </SheetTitle>
          <SheetDescription className="sr-only">
            Custom order inquiry for Queen Sugar and Crafts
          </SheetDescription>
          {!done ? <div className="mt-4"><Stepper step={step === REVIEW_STEP ? 4 : step} /></div> : null}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {done ? (
            <Confirmation onClose={close} onNew={reset} />
          ) : step === 0 ? (
            <StepOccasion />
          ) : step === 1 ? (
            <StepSizeFlavor />
          ) : step === 2 ? (
            <StepDetails />
          ) : step === 3 ? (
            <StepInspiration />
          ) : step === 4 ? (
            <StepDeliveryContact />
          ) : parsed.success ? (
            <div className="space-y-6">
              <OrderSummary order={parsed.data} onEdit={setStep} />
              <p className="flex items-start gap-2 rounded-xl bg-surface p-3 text-xs text-foreground/80">
                <Info className="mt-0.5 h-4 w-4 flex-none text-gold" aria-hidden />
                No payment is taken online. We will confirm your quote and payment details with you. You can
                attach inspiration photos in the WhatsApp chat.
              </p>
              <ConsentCheckbox
                id="order-consent"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (e.target.checked) setConsentError(false);
                }}
                error={consentError ? "Please tick the box to send your inquiry" : undefined}
              >
                I agree that Queen Sugar and Crafts may use the details I have given, including any allergy and
                dietary information, to reply to my inquiry and prepare my order, as explained in the{" "}
                <PrivacyLink />. I understand this is an inquiry, and my order is not confirmed until Queen Sugar and
                Crafts confirms the details, price and availability.
              </ConsentCheckbox>
              <SubmitActions
                prepare={prepare}
                onWhatsAppOpened={markWhatsAppSent}
                onEmailSent={() => {
                  setConsent(false);
                  completeEmail();
                }}
              />
              {completedVia === "whatsapp" ? (
                <div role="status" className="rounded-xl border border-gold/50 bg-surface p-4 text-sm">
                  <p>WhatsApp opened in a new tab. Press send there to complete your inquiry.</p>
                  <Button variant="ghost" size="sm" className="mt-2" onClick={reset}>
                    Start a new order
                  </Button>
                </div>
              ) : null}
            </div>
          ) : (
            <div role="alert" className="space-y-4 text-sm">
              <p>Some details are missing. Please go back and complete each step.</p>
              <Button variant="secondary" onClick={() => setStep(0)}>
                Back to step 1
              </Button>
            </div>
          )}
        </div>

        {!done ? (
          <div className="flex items-center justify-between gap-3 border-t border-line bg-background px-6 py-4">
            {step > 0 ? (
              <Button variant="ghost" onClick={() => setStep((step - 1) as 0 | 1 | 2 | 3 | 4)}>
                <ArrowLeft className="h-4 w-4" aria-hidden /> Back
              </Button>
            ) : (
              <Button variant="ghost" onClick={reset}>
                Start over
              </Button>
            )}
            {step < REVIEW_STEP ? (
              <Button type="submit" form={STEP_FORM_ID}>
                {step === 4 ? "Review order" : "Next"} <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            ) : (
              <Button variant="ghost" onClick={reset}>
                Start over
              </Button>
            )}
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
