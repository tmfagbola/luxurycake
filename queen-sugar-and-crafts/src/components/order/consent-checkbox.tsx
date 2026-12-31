import * as React from "react";
import { cn } from "@/lib/utils";

interface ConsentCheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  error?: string;
  children: React.ReactNode;
}

/** Required consent tick box with a link to the Privacy Notice. Works controlled or with react-hook-form. */
export const ConsentCheckbox = React.forwardRef<HTMLInputElement, ConsentCheckboxProps>(function ConsentCheckbox(
  { id, error, children, className, ...props },
  ref,
) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-5 w-5 flex-none accent-[#2C221E]"
          {...props}
        />
        <label htmlFor={id} className="text-sm leading-relaxed">
          {children}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-red-800">
          {error}
        </p>
      ) : null}
    </div>
  );
});

export function PrivacyLink({ children = "Privacy Notice" }: { children?: React.ReactNode }) {
  return (
    <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent-strong">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
