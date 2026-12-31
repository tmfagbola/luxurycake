"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Popover } from "radix-ui";
import { CalendarDays } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/input";
import { OCCASIONS } from "@/data/order-options";
import { siteConfig } from "@/data/site";
import { formatLongDate, minEventDate, parseDateString, toDateString } from "@/lib/format";
import { stepOccasionSchema, type StepOccasion } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { useOrderStore } from "@/store/order-store";

export const STEP_FORM_ID = "order-step-form";

export function StepOccasion() {
  const draft = useOrderStore((s) => s.draft);
  const updateDraft = useOrderStore((s) => s.updateDraft);
  const setStep = useOrderStore((s) => s.setStep);
  const [dateOpen, setDateOpen] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<StepOccasion>({
    resolver: zodResolver(stepOccasionSchema),
    defaultValues: { occasion: draft.occasion, eventDate: draft.eventDate ?? "" },
  });

  const minDate = minEventDate(siteConfig.leadTimeDays);

  return (
    <form
      id={STEP_FORM_ID}
      noValidate
      className="space-y-6"
      onSubmit={handleSubmit((values) => {
        updateDraft(values);
        setStep(1);
      })}
    >
      <Field id="occasion" label="What are we celebrating?" required error={errors.occasion?.message}>
        {(aria) => (
          <Select {...aria} defaultValue="" {...register("occasion")}>
            <option value="" disabled>
              Choose an occasion
            </option>
            {OCCASIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <Controller
        control={control}
        name="eventDate"
        render={({ field }) => (
          <Field
            id="eventDate"
            label="Event date"
            required
            error={errors.eventDate?.message}
            hint={`We need at least ${siteConfig.leadTimeDays} days notice.`}
          >
            {(aria) => (
              <Popover.Root open={dateOpen} onOpenChange={setDateOpen}>
                <Popover.Trigger asChild>
                  <button
                    type="button"
                    {...aria}
                    className={cn(
                      "flex h-11 w-full items-center justify-between rounded-xl border border-line bg-white/70 px-4 text-left text-sm",
                      "focus-visible:border-gold aria-[invalid=true]:border-red-700",
                      !field.value && "text-foreground/60",
                    )}
                  >
                    {field.value ? formatLongDate(field.value) : "Choose a date"}
                    <CalendarDays className="h-4 w-4" aria-hidden />
                  </button>
                </Popover.Trigger>
                <Popover.Portal>
                  <Popover.Content
                    align="start"
                    sideOffset={8}
                    className="z-[60] rounded-2xl border border-line bg-background p-3 shadow-xl"
                  >
                    <Calendar
                      mode="single"
                      selected={parseDateString(field.value)}
                      defaultMonth={parseDateString(field.value) ?? minDate}
                      onSelect={(d) => {
                        if (d) {
                          field.onChange(toDateString(d));
                          setDateOpen(false);
                        }
                      }}
                      disabled={{ before: minDate }}
                    />
                  </Popover.Content>
                </Popover.Portal>
              </Popover.Root>
            )}
          </Field>
        )}
      />
    </form>
  );
}
