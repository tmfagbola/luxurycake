import { z } from "zod";
import {
  ALLERGY_IDS,
  BUDGET_IDS,
  CONTACT_METHOD_IDS,
  CONTACT_TOPIC_IDS,
  FILLING_IDS,
  FINISH_IDS,
  FULFILMENT_IDS,
  OCCASION_IDS,
  SIZE_IDS,
  SPONGE_IDS,
} from "@/data/order-options";
import { siteConfig } from "@/data/site";
import { isAtLeastLeadTime } from "@/lib/format";

const PHONE_RE = /^[+()\d][\d\s().-]{6,19}$/;

export const stepOccasionSchema = z.object({
  occasion: z.enum(OCCASION_IDS, { error: "Please choose an occasion" }),
  eventDate: z
    .string({ error: "Please choose a date" })
    .min(1, "Please choose a date")
    .refine(
      (d) => isAtLeastLeadTime(d, siteConfig.leadTimeDays),
      `Please choose a date at least ${siteConfig.leadTimeDays} days from today`,
    ),
});

export const stepSizeFlavorSchema = z.object({
  size: z.enum(SIZE_IDS, { error: "Please choose a size" }),
  sponge: z.enum(SPONGE_IDS, { error: "Please choose a sponge flavor" }),
  filling: z.enum(FILLING_IDS, { error: "Please choose a filling" }),
  finish: z.enum(FINISH_IDS, { error: "Please choose a finish" }),
});

export const stepDetailsSchema = z.object({
  cakeMessage: z.string().trim().max(80, "Keep the cake message to 80 characters or fewer"),
  allergies: z.array(z.enum(ALLERGY_IDS)),
  allergyOther: z.string().trim().max(200, "Up to 200 characters"),
  budget: z.enum(BUDGET_IDS).optional(),
});

const linkSchema = z.url({ error: "Enter a full link starting with https://" });

/** Must be ticked. Used by the order review screen and the contact form. */
export const consentSchema = z.boolean().refine((v) => v === true, "Please tick the box to continue");

export const stepInspirationSchema = z.object({
  referenceItemId: z.string().optional(),
  referenceLinks: z.array(linkSchema).max(5, "Up to 5 links"),
  notes: z.string().max(1000, "Notes can be up to 1000 characters"),
});

const emailSchema = z.string().trim().max(200).email("Enter a valid email address");
const phoneSchema = z
  .string()
  .trim()
  .regex(PHONE_RE, "Enter a valid phone number");

/** Optional text field that is either empty or passes `schema`. */
const optionalOr = <T extends z.ZodType<string>>(schema: T) => z.union([z.literal(""), schema]);

export const stepDeliverySchema = z
  .object({
    fulfilment: z.enum(FULFILMENT_IDS, { error: "Please choose delivery or pickup" }),
    address: z.string().trim().max(300),
    name: z.string().trim().min(2, "Please enter your name").max(100),
    email: optionalOr(emailSchema),
    phone: optionalOr(phoneSchema),
    preferredContact: z.enum(CONTACT_METHOD_IDS).optional(),
  })
  .superRefine((v, ctx) => {
    if (v.fulfilment === "delivery" && v.address.length < 5) {
      ctx.addIssue({ code: "custom", path: ["address"], message: "Please enter the delivery address" });
    }
    if (!v.email && !v.phone) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Enter an email or a phone number" });
    }
  });

export const inquirySchema = z.object({
  ...stepOccasionSchema.shape,
  ...stepSizeFlavorSchema.shape,
  ...stepDetailsSchema.shape,
  ...stepInspirationSchema.shape,
  ...stepDeliverySchema.shape,
});

export type StepOccasion = z.infer<typeof stepOccasionSchema>;
export type StepSizeFlavor = z.infer<typeof stepSizeFlavorSchema>;
export type StepDetails = z.infer<typeof stepDetailsSchema>;
export type StepInspiration = z.infer<typeof stepInspirationSchema>;
export type StepDelivery = z.infer<typeof stepDeliverySchema>;
export type InquiryOrder = StepOccasion & StepSizeFlavor & StepDetails & StepInspiration & StepDelivery;

export type InquiryDraft = Partial<InquiryOrder>;

export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(100),
    email: optionalOr(emailSchema),
    phone: optionalOr(phoneSchema),
    topic: z.enum(CONTACT_TOPIC_IDS, { error: "Please choose a topic" }),
    message: z.string().trim().min(5, "Please write a short message").max(1000),
    consent: consentSchema,
  })
  .superRefine((v, ctx) => {
    if (!v.email && !v.phone) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Enter an email or a phone number" });
    }
  });

export type ContactMessage = z.infer<typeof contactSchema>;
