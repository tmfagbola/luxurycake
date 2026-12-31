import { cn } from "@/lib/utils";

interface MediaFrameProps {
  className?: string;
  children: React.ReactNode;
  /** Tailwind aspect class, for example "aspect-[4/5]". */
  aspect?: string;
}

/** Gallery-style frame: rounded, with a fine gold inner outline. */
export function MediaFrame({ className, children, aspect = "aspect-[4/5]" }: MediaFrameProps) {
  return (
    <div className={cn("relative overflow-hidden bg-surface shadow-xl shadow-foreground/10", aspect, className)}>
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-gold/70" />
    </div>
  );
}
