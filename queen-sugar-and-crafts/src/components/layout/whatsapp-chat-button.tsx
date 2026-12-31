"use client";

import { MessageCircle } from "lucide-react";
import { whatsappNumber } from "@/lib/env";
import { buildWhatsAppUrl } from "@/lib/order-message";

/** Quick-chat link for the footer and contact section. Hidden when the number is not configured. */
export function WhatsAppChatButton({ className }: { className?: string }) {
  if (!whatsappNumber) return null;
  const href = buildWhatsAppUrl(whatsappNumber, "Hello! I would like to ask about a cake.");
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        className ??
        "inline-flex h-11 items-center gap-2 bg-gold px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#2C221E] transition-colors hover:bg-[#d4a91f]"
      }
    >
      <MessageCircle className="h-4 w-4" aria-hidden />
      <span>Chat on WhatsApp</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
