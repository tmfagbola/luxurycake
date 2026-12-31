"use client";

import * as React from "react";
import { Dialog as D } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;
export const DialogTitle = D.Title;
export const DialogDescription = D.Description;

export function DialogOverlay({ className, ...props }: React.ComponentPropsWithoutRef<typeof D.Overlay>) {
  return (
    <D.Overlay
      className={cn(
        "fixed inset-0 z-50 bg-foreground/60 backdrop-blur-sm data-[state=open]:animate-in",
        className,
      )}
      {...props}
    />
  );
}

interface DialogContentProps extends React.ComponentPropsWithoutRef<typeof D.Content> {
  closeLabel?: string;
  hideClose?: boolean;
}

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  { className, children, closeLabel = "Close", hideClose, ...props },
  ref,
) {
  return (
    <D.Portal>
      <DialogOverlay />
      <D.Content ref={ref} className={cn("fixed z-50 focus:outline-none", className)} {...props}>
        {children}
        {hideClose ? null : (
          <D.Close
            aria-label={closeLabel}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow transition-colors hover:bg-background"
          >
            <X className="h-5 w-5" aria-hidden />
          </D.Close>
        )}
      </D.Content>
    </D.Portal>
  );
});

/** Slide-over panel (shadcn "Sheet") built on Radix Dialog. */
export const Sheet = D.Root;
export const SheetTitle = D.Title;
export const SheetDescription = D.Description;
export const SheetClose = D.Close;

export const SheetContent = React.forwardRef<HTMLDivElement, DialogContentProps>(function SheetContent(
  { className, children, closeLabel = "Close", ...props },
  ref,
) {
  return (
    <D.Portal>
      <DialogOverlay />
      <D.Content
        ref={ref}
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex h-dvh w-full flex-col bg-background shadow-2xl sm:max-w-lg focus:outline-none",
          className,
        )}
        {...props}
      >
        {children}
        <D.Close
          aria-label={closeLabel}
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/5"
        >
          <X className="h-5 w-5" aria-hidden />
        </D.Close>
      </D.Content>
    </D.Portal>
  );
});
