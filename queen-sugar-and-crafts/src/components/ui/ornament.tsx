import { cn } from "@/lib/utils";

/** Gold flourish: fading rules, small dots and a central diamond. Decorative. */
export function Ornament({ className, align = "center" }: { className?: string; align?: "center" | "start" }) {
  return (
    <div
      aria-hidden
      className={cn("flex items-center gap-2 text-gold", align === "center" ? "justify-center" : "justify-start", className)}
    >
      {align === "center" ? <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/80" /> : null}
      <span className="h-1 w-1 rotate-45 bg-gold/70" />
      <span className="h-2.5 w-2.5 rotate-45 border border-gold" />
      <span className="h-1 w-1 rotate-45 bg-gold/70" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/80" />
    </div>
  );
}
