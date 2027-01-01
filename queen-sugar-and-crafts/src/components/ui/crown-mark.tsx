import { cn } from "@/lib/utils";

/** Gold crown emblem. Decorative. */
export function CrownMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" aria-hidden className={cn("h-8 w-12", className)}>
      <defs>
        <linearGradient id="crown-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dc93" />
          <stop offset="0.45" stopColor="#c9a03a" />
          <stop offset="1" stopColor="#8e6a1b" />
        </linearGradient>
      </defs>
      <path
        d="M6 34 L4 12 L18 22 L32 4 L46 22 L60 12 L58 34 Z"
        fill="none"
        stroke="url(#crown-gold)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M8 38 H56" stroke="url(#crown-gold)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="4" cy="11" r="2.4" fill="url(#crown-gold)" />
      <circle cx="32" cy="3.2" r="2.6" fill="url(#crown-gold)" />
      <circle cx="60" cy="11" r="2.4" fill="url(#crown-gold)" />
      <path d="M32 18 L35 22 L32 26 L29 22 Z" fill="url(#crown-gold)" />
    </svg>
  );
}
