"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field } from "@/components/ui/field";
import { Input, Select, Textarea } from "@/components/ui/input";
import { CONTACT_METHODS, FULFILMENTS } from "@/data/order-options";
import { siteConfig } from "@/data/site";
import { stepDeliverySchema, type StepDelivery } from "@/lib/schemas";
import { useOrderStore } from "@/store/order-store";
import { STEP_FORM_ID } from "./step-occasion";

export function StepDeliveryContact() {
  const draft = useOrderStore((s) => s.draft);
  const updateDraft = useOrderStore((s) => s.updateDraft);
  const setStep = useOrderStore((s) => s.setStep);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<StepDelivery>({
    resolver: zodResolver(stepDeliverySchema),
    defaultValues: {
      fulfilment: draft.fulfilment ?? "pickup",
      address: draft.address ?? "",
      name: draft.name ?? "",
      email: draft.email ?? "",
      phone: draft.phone ?? "",
      preferredContact: draft.preferredContact,
    },
  });

  const fulfilment = useWatch({ control, name: "fulfilment" });

  return (
    <form
      id={STEP_FORM_ID}
      noValidate
      className="space-y-6"
      onSubmit={handleSubmit((values) => {
        updateDraft(values);
        setStep(4);
      })}
    >
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Delivery or pickup</legend>
        <div className="grid grid-cols-2 gap-3">
          {FULFILMENTS.map((o) => (
            <label
              key={o.id}
              className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-line bg-white/70 px-4 text-sm font-medium transition-colors hover:bg-foreground/5 has-[:checked]:border-foreground has-[:checked]:bg-surface has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold"
            >
              <input type="radio" value={o.id} className="sr-only" {...register("fulfilment")} />
              {o.label}
            </label>
          ))}
        </div>
        {fulfilment === "pickup" ? (
          <p className="text-xs text-foreground/75">
            {siteConfig.pickup.address}. {siteConfig.pickup.notes}
          </p>
        ) : null}
      </fieldset>

      {fulfilment === "delivery" ? (
        <Field id="address" label="Delivery address" required error={errors.address?.message}>
          {(aria) => <Textarea {...aria} rows={3} autoComplete="street-address" {...register("address")} />}
        </Field>
      ) : null}

      <Field id="name" label="Your name" required error={errors.name?.message}>
        {(aria) => <Input {...aria} autoComplete="name" {...register("name")} />}
      </Field>

      <Field id="email" label="Email" error={errors.email?.message} hint="Email or phone is required.">
        {(aria) => <Input {...aria} type="email" inputMode="email" autoComplete="email" {...register("email")} />}
      </Field>

      <Field id="phone" label="Phone" error={errors.phone?.message}>
        {(aria) => <Input {...aria} type="tel" inputMode="tel" autoComplete="tel" {...register("phone")} />}
      </Field>

      <Field id="preferredContact" label="Preferred way to hear from us">
        {(aria) => (
          <Select {...aria} {...register("preferredContact", { setValueAs: (v: string) => v || undefined })}>
            <option value="">No preference</option>
            {CONTACT_METHODS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </Select>
        )}
      </Field>
    </form>
  );
}
