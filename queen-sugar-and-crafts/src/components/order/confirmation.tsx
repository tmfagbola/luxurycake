import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Confirmation({ onClose, onNew }: { onClose: () => void; onNew: () => void }) {
  return (
    <div className="flex flex-col items-center px-2 py-10 text-center">
      <CheckCircle2 className="h-14 w-14 text-gold" aria-hidden />
      <h3 className="mt-6 font-serif text-3xl">Thank you!</h3>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/80">
        Your inquiry has been sent. We will reply within one working day to confirm details, your final
        quote and how to pay. No payment is taken online.
      </p>
      <p className="mt-4 max-w-sm text-sm text-foreground/80">
        Have inspiration photos? Send them to us on WhatsApp and mention your name.
      </p>
      <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
        <Button onClick={onClose}>Close</Button>
        <Button variant="ghost" onClick={onNew}>
          Start a new order
        </Button>
      </div>
    </div>
  );
}
