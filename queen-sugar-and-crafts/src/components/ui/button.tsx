import * as React from "react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "gold";
type Size = "sm" | "md" | "lg" | "icon";

const variants: Record<Variant, string> = {
  primary: "bg-foreground text-background hover:bg-foreground/90",
  secondary: "border border-foreground/30 bg-transparent text-foreground hover:border-gold hover:text-gold",
  ghost: "bg-transparent text-foreground hover:bg-foreground/5",
  light: "bg-background text-foreground hover:bg-background/90",
  gold:
    "relative isolate overflow-hidden bg-[linear-gradient(135deg,#a47a1e_0%,#e3c56f_42%,#c9a03a_58%,#8f6b1c_100%)] font-display font-semibold uppercase tracking-[0.2em] text-[#1a120e] shadow-[0_8px_30px_-10px_rgba(197,155,39,0.6)] " +
    "before:absolute before:inset-0 before:-z-10 before:-translate-x-full before:bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.55)_50%,transparent_70%)] before:transition-transform before:duration-700 hover:before:translate-x-full",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-8 text-base",
  icon: "h-11 w-11",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", asChild = false, type, ...props },
  ref,
) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : (type ?? "button")}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-wide transition-colors",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});
