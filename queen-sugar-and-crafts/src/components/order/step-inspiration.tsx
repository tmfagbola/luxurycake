"use client";

import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Camera } from "lucide-react";
import { Field } from "@/components/ui/field";
import { Select, Textarea } from "@/components/ui/input";
import { catalog, getItem } from "@/data/catalog";
import { formatPrice } from "@/lib/format";
import { stepInspirationSchema } from "@/lib/schemas";
import { useOrderStore } from "@/store/order-store";
import { STEP_FORM_ID } from "./step-occasion";

/** The form edits links as one-per-line text. They are converted to an array on save. */
const formSchema = z
  .object({
    referenceItemId: z.string().optional(),
    linksText: z.string().max(1500),
    notes: z.string().max(1000, "Notes can be up to 1000 characters"),
  })
  .superRefine((v, ctx) => {
    const links = splitLinks(v.linksText);
    const parsed = stepInspirationSchema.shape.referenceLinks.safeParse(links);
    if (!parsed.success) {
      ctx.addIssue({
        code: "custom",
        path: ["linksText"],
        message: parsed.error.issues[0]?.message ?? "Check your links",
      });
    }
  });

type FormValues = z.infer<typeof formSchema>;

function splitLinks(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

export function StepInspiration() {
  const draft = useOrderStore((s) => s.draft);
  const updateDraft = useOrderStore((s) => s.updateDraft);
  const setStep = useOrderStore((s) => s.setStep);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      referenceItemId: draft.referenceItemId ?? "",
      linksText: (draft.referenceLinks ?? []).join("\n"),
      notes: draft.notes ?? "",
    },
  });

  const refId = useWatch({ control, name: "referenceItemId" });
  const notes = useWatch({ control, name: "notes" }) ?? "";
  const item = getItem(refId || undefined);
  const thumb = item ? (item.type === "image" ? item.src : item.poster) : null;

  return (
    <form
      id={STEP_FORM_ID}
      noValidate
      className="space-y-6"
      onSubmit={handleSubmit((v) => {
        updateDraft({
          referenceItemId: v.referenceItemId || undefined,
          referenceLinks: splitLinks(v.linksText),
          notes: v.notes.trim(),
        });
        setStep(3);
      })}
    >
      {item && thumb ? (
        <div className="flex items-center gap-4 rounded-2xl border border-gold/50 bg-surface p-3">
          <Image src={thumb} alt={item.alt} width={80} height={80} className="h-20 w-20 rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.18em] text-accent-strong">Your inspiration</p>
            <p className="truncate font-serif text-lg">{item.title}</p>
            <p className="text-sm text-foreground/75">From {formatPrice(item.startingPrice)}</p>
          </div>
        </div>
      ) : null}

      <Field
        id="referenceItemId"
        label="Reference design"
        hint="Pick a design from our exhibition as a starting point, or leave blank for something new."
      >
        {(aria) => (
          <Select {...aria} {...register("referenceItemId")}>
            <option value="">No reference, something new</option>
            {catalog.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <Field
        id="linksText"
        label="Inspiration links (optional)"
        error={errors.linksText?.message}
        hint="One link per line, for example a Pinterest or Instagram post. Up to 5."
      >
        {(aria) => <Textarea {...aria} rows={3} placeholder="https://" {...register("linksText")} />}
      </Field>

      <Field id="notes" label="Theme, colors and craft notes" error={errors.notes?.message}>
        {(aria) => (
          <>
            <Textarea
              {...aria}
              rows={5}
              maxLength={1000}
              placeholder="Colors, flowers, message on the cake, allergies, handmade toppers…"
              {...register("notes")}
            />
            <p className="text-right text-xs text-foreground/70" aria-hidden>
              {notes.length}/1000
            </p>
          </>
        )}
      </Field>

      <p className="flex items-start gap-2 rounded-xl bg-surface p-3 text-xs text-foreground/80">
        <Camera className="mt-0.5 h-4 w-4 flex-none text-gold" aria-hidden />
        Have your own inspiration photos? Attach them in the WhatsApp chat after you send your inquiry.
      </p>
    </form>
  );
}
