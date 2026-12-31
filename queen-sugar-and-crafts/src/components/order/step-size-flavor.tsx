"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/input";
import { FILLINGS, FINISHES, SIZES, SPONGES } from "@/data/order-options";
import { stepSizeFlavorSchema, type StepSizeFlavor } from "@/lib/schemas";
import { useOrderStore } from "@/store/order-store";
import { STEP_FORM_ID } from "./step-occasion";

export function RadioCards<T extends string>({
  legend,
  name,
  options,
  register,
  error,
}: {
  legend: string;
  name: string;
  options: readonly { id: T; label: string; note?: string }[];
  register: ReturnType<typeof useForm<StepSizeFlavor>>["register"];
  error?: string;
}) {
  return (
    <fieldset className="space-y-2" aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-sm font-medium">
        {legend} <span aria-hidden className="text-accent-strong">*</span>
      </legend>
      <div className="grid grid-cols-2 gap-3">
        {options.map((o) => (
          <label
            key={o.id}
            className="relative flex min-h-14 cursor-pointer flex-col justify-center rounded-xl border border-line bg-white/70 px-4 py-3 text-sm transition-colors hover:bg-foreground/5 has-[:checked]:border-foreground has-[:checked]:bg-surface has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold"
          >
            <input
              type="radio"
              value={o.id}
              className="peer sr-only"
              {...register(name as keyof StepSizeFlavor)}
            />
            <span className="font-medium">{o.label}</span>
            {o.note ? <span className="text-xs text-foreground/70">{o.note}</span> : null}
          </label>
        ))}
      </div>
      {error ? (
        <p id={`${name}-error`} role="alert" className="text-xs font-medium text-red-800">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

export function StepSizeFlavor() {
  const draft = useOrderStore((s) => s.draft);
  const updateDraft = useOrderStore((s) => s.updateDraft);
  const setStep = useOrderStore((s) => s.setStep);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StepSizeFlavor>({
    resolver: zodResolver(stepSizeFlavorSchema),
    defaultValues: { size: draft.size, sponge: draft.sponge, filling: draft.filling, finish: draft.finish },
  });

  return (
    <form
      id={STEP_FORM_ID}
      noValidate
      className="space-y-6"
      onSubmit={handleSubmit((values) => {
        updateDraft(values);
        setStep(2);
      })}
    >
      <RadioCards
        legend="Size"
        name="size"
        options={SIZES.map((s) => ({ id: s.id, label: s.label, note: s.servings }))}
        register={register}
        error={errors.size?.message}
      />

      <Field id="sponge" label="Sponge flavor" required error={errors.sponge?.message}>
        {(aria) => (
          <Select {...aria} defaultValue="" {...register("sponge")}>
            <option value="" disabled>
              Choose a sponge
            </option>
            {SPONGES.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <Field id="filling" label="Filling" required error={errors.filling?.message}>
        {(aria) => (
          <Select {...aria} defaultValue="" {...register("filling")}>
            <option value="" disabled>
              Choose a filling
            </option>
            {FILLINGS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <RadioCards legend="Finish" name="finish" options={FINISHES} register={register} error={errors.finish?.message} />
    </form>
  );
}
