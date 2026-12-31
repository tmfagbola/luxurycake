import Image from "next/image";
import { Pencil } from "lucide-react";
import { getItem } from "@/data/catalog";
import { contactLines, orderLines } from "@/lib/order-message";
import type { InquiryOrder } from "@/lib/schemas";
import type { OrderStep } from "@/store/order-store";

interface OrderSummaryProps {
  order: InquiryOrder;
  onEdit: (step: OrderStep) => void;
}

const SECTIONS: { title: string; step: OrderStep; labels: string[] }[] = [
  { title: "Occasion", step: 0, labels: ["Occasion", "Date"] },
  { title: "Cake", step: 1, labels: ["Size", "Sponge", "Filling", "Finish"] },
  { title: "Cake details", step: 2, labels: ["Message on cake", "Allergies / dietary", "Budget"] },
  { title: "Inspiration", step: 3, labels: ["Reference design", "Reference links", "Notes"] },
  { title: "Delivery & contact", step: 4, labels: ["Delivery or pickup", "Name", "Email", "Phone", "Preferred contact"] },
];

export function OrderSummary({ order, onEdit }: OrderSummaryProps) {
  const item = getItem(order.referenceItemId);
  const lines = new Map([...orderLines(order, item), ...contactLines(order)]);
  const thumb = item ? (item.type === "image" ? item.src : item.poster) : null;

  return (
    <div className="space-y-5">
      {SECTIONS.map((section) => {
        const rows = section.labels.filter((l) => lines.has(l));
        return (
          <section key={section.title} aria-labelledby={`sum-${section.step}`} className="rounded-2xl border border-line bg-white/60 p-4">
            <div className="flex items-center justify-between">
              <h3 id={`sum-${section.step}`} className="font-serif text-lg">
                {section.title}
              </h3>
              <button
                type="button"
                onClick={() => onEdit(section.step)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs text-accent-strong hover:bg-foreground/5"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit<span className="sr-only"> {section.title}</span>
              </button>
            </div>
            {section.step === 3 && thumb && item ? (
              <div className="mt-3 flex items-center gap-3">
                <Image src={thumb} alt={item.alt} width={64} height={64} className="h-16 w-16 rounded-lg object-cover" />
                <p className="text-sm font-medium">{lines.get("Reference design")}</p>
              </div>
            ) : null}
            <dl className="mt-3 space-y-2 text-sm">
              {rows
                .filter((l) => !(section.step === 3 && l === "Reference design" && thumb))
                .map((l) => (
                  <div key={l} className="grid grid-cols-[9rem_1fr] gap-3">
                    <dt className="text-foreground/70">{l}</dt>
                    <dd className="break-words">{lines.get(l)}</dd>
                  </div>
                ))}
            </dl>
          </section>
        );
      })}
    </div>
  );
}
