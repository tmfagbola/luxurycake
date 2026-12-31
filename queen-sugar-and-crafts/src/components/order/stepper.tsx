import { cn } from "@/lib/utils";
import type { OrderStep } from "@/store/order-store";

export const STEP_TITLES = [
  "Occasion & date",
  "Size & flavor",
  "Cake details",
  "Inspiration",
  "Delivery & contact",
] as const;

export function Stepper({ step }: { step: OrderStep }) {
  return (
    <ol aria-label="Order progress" className="flex gap-2">
      {STEP_TITLES.map((title, i) => (
        <li
          key={title}
          aria-current={step === i ? "step" : undefined}
          className={cn("h-1.5 flex-1 rounded-full", i <= step ? "bg-gold" : "bg-foreground/15")}
        >
          <span className="sr-only">
            Step {i + 1}: {title}
            {i < step ? " (done)" : ""}
          </span>
        </li>
      ))}
    </ol>
  );
}
