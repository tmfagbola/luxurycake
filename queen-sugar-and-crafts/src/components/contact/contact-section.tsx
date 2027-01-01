"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Clock, Mail, MapPin } from "lucide-react";
import { SocialLinks } from "@/components/layout/social-links";
import { ConsentCheckbox, PrivacyLink } from "@/components/order/consent-checkbox";
import { SubmitActions, type PreparedSubmission } from "@/components/order/submit-actions";
import { Field } from "@/components/ui/field";
import { Input, Select, Textarea } from "@/components/ui/input";
import { CONTACT_TOPICS } from "@/data/order-options";
import { siteConfig } from "@/data/site";
import { formspreeEndpoint } from "@/lib/env";
import { buildContactMessage, buildContactPayload } from "@/lib/order-message";
import { contactSchema, type ContactMessage } from "@/lib/schemas";

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const {
    register,
    getValues,
    trigger,
    reset,
    formState: { errors },
  } = useForm<ContactMessage>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", topic: undefined, message: "", consent: false },
  });

  /** Synchronous so the WhatsApp tab opens inside the click event. */
  function prepare(): PreparedSubmission | null {
    const result = contactSchema.safeParse(getValues());
    if (!result.success) {
      void trigger();
      return null;
    }
    return { message: buildContactMessage(result.data), payload: buildContactPayload(result.data) };
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-script text-4xl text-accent-strong md:text-5xl">get in touch</p>
          <h2 id="contact-title" className="mt-2 font-display text-3xl uppercase leading-snug tracking-[0.1em] md:text-4xl">
            Let&rsquo;s talk about your cake
          </h2>
          <div aria-hidden className="mt-6 flex items-center gap-3">
            <span className="h-2 w-2 rotate-45 bg-gold" />
            <span className="h-px w-16 bg-gold/70" />
          </div>
          <p className="mt-6 text-foreground/80">
            Questions about flavors, allergies, or availability? Send us a message and we will reply by email or
            phone within one working day. For a full custom order, use the Order Inquiry button.
          </p>
          <div className="mt-8 border border-gold/70 p-2">
            <div className="border border-gold/40 p-6">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em]">
                <Clock className="h-4 w-4 text-gold" aria-hidden /> Business hours
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {siteConfig.hours.map((h) => (
                  <li key={h.days} className="flex items-baseline gap-2">
                    <span>{h.days}</span>
                    <span aria-hidden className="flex-1 border-b border-dotted border-foreground/40" />
                    <span className="whitespace-nowrap">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 flex gap-3 text-sm">
            <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold" aria-hidden />
            <span>
              <span className="font-medium">Pickup: </span>
              <span className="text-foreground/75">{siteConfig.pickup.address}</span>{" "}
              <a
                href={siteConfig.pickup.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-strong underline underline-offset-4"
              >
                Map<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </span>
          </p>
          <p className="mt-3 flex gap-3 text-sm">
            <Mail className="mt-0.5 h-4 w-4 flex-none text-gold" aria-hidden />
            <span>
              <span className="font-medium">Email: </span>
              <a
                href={`mailto:${siteConfig.legal.contactEmail}`}
                className="text-accent-strong underline underline-offset-4"
              >
                {siteConfig.legal.contactEmail}
              </a>
            </span>
          </p>
          <div className="mt-8">
            <p className="font-display text-xs uppercase tracking-[0.25em]">Follow our work</p>
            <SocialLinks className="mt-5 pl-1.5" />
          </div>
        </div>

        <div className="border border-gold/30 bg-white/70 shadow-[0_20px_60px_-30px_rgba(44,34,30,0.35)] p-6 md:p-10 lg:col-span-7">
          {sent ? (
            <div role="status" className="flex flex-col items-center py-10 text-center">
              <CheckCircle2 className="h-12 w-12 text-gold" aria-hidden />
              <h3 className="mt-4 font-serif text-2xl">Message sent</h3>
              <p className="mt-2 text-sm text-foreground/80">Thank you. We will reply within one working day.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm underline underline-offset-4">
                Send another message
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <Field id="contact-name" label="Your name" required error={errors.name?.message}>
                {(aria) => <Input {...aria} autoComplete="name" {...register("name")} />}
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="contact-email" label="Email" error={errors.email?.message} hint="Email or phone is required.">
                  {(aria) => <Input {...aria} type="email" autoComplete="email" {...register("email")} />}
                </Field>
                <Field id="contact-phone" label="Phone" error={errors.phone?.message}>
                  {(aria) => <Input {...aria} type="tel" autoComplete="tel" {...register("phone")} />}
                </Field>
              </div>
              <Field id="contact-topic" label="What is your message about?" required error={errors.topic?.message}>
                {(aria) => (
                  <Select {...aria} defaultValue="" {...register("topic")}>
                    <option value="" disabled>
                      Choose a topic
                    </option>
                    {CONTACT_TOPICS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field id="contact-message" label="Message" required error={errors.message?.message}>
                {(aria) => <Textarea {...aria} rows={5} maxLength={1000} {...register("message")} />}
              </Field>
              <ConsentCheckbox id="contact-consent" error={errors.consent?.message} {...register("consent")}>
                I agree that Queen Sugar and Crafts may use the details I have given to reply to my message, as
                explained in the <PrivacyLink />.
              </ConsentCheckbox>
              <SubmitActions
                prepare={prepare}
                // Without a Formspree form, the contact form sends its message by WhatsApp instead.
                showWhatsApp={!formspreeEndpoint}
                emailLabel="Send message"
                successMessage="Thank you! Your message has been sent."
                onEmailSent={() => {
                  reset();
                  setSent(true);
                }}
              />
            </form>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}
