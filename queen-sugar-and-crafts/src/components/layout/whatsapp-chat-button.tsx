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
        "inline-flex h-11 items-center gap-2 bg-[linear-gradient(135deg,#a47a1e_0%,#e3c56f_42%,#c9a03a_58%,#8f6b1c_100%)] px-6 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#1a120e] shadow-[0_8px_30px_-10px_rgba(197,155,39,0.6)] transition-[filter] hover:brightness-110"
      }
    >
      <MessageCircle className="h-4 w-4" aria-hidden />
      <span>Chat on WhatsApp</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
