import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getItem } from "@/data/catalog";
import {
  stepOccasionSchema,
  stepSizeFlavorSchema,
  type InquiryDraft,
} from "@/lib/schemas";

/** 0 to 4 are the form steps, 5 is the review screen. */
export type OrderStep = 0 | 1 | 2 | 3 | 4 | 5;
export const REVIEW_STEP = 5 as const;
export type SubmitStatus = "idle" | "success";

interface OrderState {
  isOpen: boolean;
  step: OrderStep;
  status: SubmitStatus;
  completedVia?: "email" | "whatsapp";
  draft: InquiryDraft;

  openOrder: (opts?: { itemId?: string }) => void;
  close: () => void;
  setStep: (step: OrderStep) => void;
  updateDraft: (patch: InquiryDraft) => void;
  reset: () => void;
  markWhatsAppSent: () => void;
  /** Called after Formspree accepts the order. Clears the draft. */
  completeEmail: () => void;
}

function firstIncompleteStep(draft: InquiryDraft): OrderStep {
  if (!stepOccasionSchema.safeParse(draft).success) return 0;
  if (!stepSizeFlavorSchema.safeParse(draft).success) return 1;
  return 2;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      isOpen: false,
      step: 0,
      status: "idle",
      draft: {},

      openOrder: (opts) => {
        const state = get();
        // A finished order starts a fresh form.
        const base: InquiryDraft = state.status === "success" ? {} : state.draft;
        const baseState = state.status === "success" ? { status: "idle" as const, completedVia: undefined } : {};

        if (opts?.itemId) {
          const item = getItem(opts.itemId);
          const draft: InquiryDraft = { ...base, referenceItemId: opts.itemId };
          if (item?.suggestedSize && !draft.size) draft.size = item.suggestedSize;
          set({
            ...baseState,
            draft,
            isOpen: true,
            step: firstIncompleteStep(draft),
          });
          return;
        }
        set({ ...baseState, draft: base, isOpen: true });
      },

      close: () => set({ isOpen: false }),
      setStep: (step) => set({ step }),
      updateDraft: (patch) => set((s) => ({ draft: { ...s.draft, ...patch } })),
      reset: () =>
        set({ draft: {}, step: 0, status: "idle", completedVia: undefined }),
      markWhatsAppSent: () => set({ completedVia: "whatsapp" }),

      completeEmail: () =>
        set({ status: "success", completedVia: "email", draft: {}, step: 0 }),
    }),
    {
      name: "qsc-order",
      version: 1,
      storage: createJSONStorage(() => sessionStorage),
      skipHydration: true,
      partialize: (s) => ({ draft: s.draft, step: s.step }),
      migrate: () => ({ draft: {}, step: 0 }),
    },
  ),
);
