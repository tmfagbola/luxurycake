import { cn } from "@/lib/utils";

/** Thin gold rule with a diamond in the middle. Decorative. */
export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-3 text-gold", className)}>
      <span className="h-px w-12 bg-gold/70" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px w-12 bg-gold/70" />
    </div>
  );
}
