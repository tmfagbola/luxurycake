"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldAlert } from "lucide-react";
import { Field } from "@/components/ui/field";
import { Input, Select } from "@/components/ui/input";
import { ALLERGIES, BUDGETS } from "@/data/order-options";
import { stepDetailsSchema, type StepDetails } from "@/lib/schemas";
import { useOrderStore } from "@/store/order-store";
import { STEP_FORM_ID } from "./step-occasion";

export function StepDetails() {
  const draft = useOrderStore((s) => s.draft);
  const updateDraft = useOrderStore((s) => s.updateDraft);
  const setStep = useOrderStore((s) => s.setStep);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<StepDetails>({
    resolver: zodResolver(stepDetailsSchema),
    defaultValues: {
      cakeMessage: draft.cakeMessage ?? "",
      allergies: draft.allergies ?? [],
      allergyOther: draft.allergyOther ?? "",
      budget: draft.budget,
    },
  });
  const message = useWatch({ control, name: "cakeMessage" }) ?? "";

  return (
    <form
      id={STEP_FORM_ID}
      noValidate
      className="space-y-6"
      onSubmit={handleSubmit((values) => {
        updateDraft(values);
        setStep(3);
      })}
    >
      <Field
        id="cakeMessage"
        label="Message on the cake (optional)"
        error={errors.cakeMessage?.message}
        hint="For example: Happy 30th Birthday Amara. Leave blank for no writing."
      >
        {(aria) => (
          <>
            <Input {...aria} maxLength={80} {...register("cakeMessage")} />
            <p className="text-right text-xs text-foreground/70" aria-hidden>
              {message.length}/80
            </p>
          </>
        )}
      </Field>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">Allergies and dietary needs</legend>
        <p className="text-xs text-foreground/75">
          Tick everything that applies to anyone eating the cake. If none apply, leave all unticked.
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {ALLERGIES.map((a) => (
            <label
              key={a.id}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line bg-white/70 px-3 text-sm transition-colors hover:bg-foreground/5 has-[:checked]:border-foreground has-[:checked]:bg-surface has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold"
            >
              <input
                type="checkbox"
                value={a.id}
                className="h-4 w-4 flex-none accent-[#2C221E]"
                {...register("allergies")}
              />
              {a.label}
            </label>
          ))}
        </div>
        <Field id="allergyOther" label="Other allergies or details" error={errors.allergyOther?.message}>
          {(aria) => <Input {...aria} maxLength={200} {...register("allergyOther")} />}
        </Field>
        <p className="flex items-start gap-2 rounded-xl bg-surface p-3 text-xs text-foreground/80">
          <ShieldAlert className="mt-0.5 h-4 w-4 flex-none text-gold" aria-hidden />
          Please list every allergy. We will confirm what is possible with you before the order is agreed.
        </p>
      </fieldset>

      <Field id="budget" label="Budget" hint="A rough range helps us suggest the right design and size.">
        {(aria) => (
          <Select {...aria} {...register("budget", { setValueAs: (v: string) => v || undefined })}>
            <option value="">Prefer not to say</option>
            {BUDGETS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </Select>
        )}
      </Field>
    </form>
  );
}
