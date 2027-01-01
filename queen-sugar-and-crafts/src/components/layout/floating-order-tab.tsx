"use client";

import { useOrderStore } from "@/store/order-store";

/** Vertical gold tab on the right edge (desktop only) that opens the order form. */
export function FloatingOrderTab() {
  const isOpen = useOrderStore((s) => s.isOpen);
  const openOrder = useOrderStore((s) => s.openOrder);
  if (isOpen) return null;
  return (
    <button
      type="button"
      onClick={() => openOrder()}
      className="fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 bg-[linear-gradient(180deg,#e3c56f,#a47a1e)] px-3 py-6 font-display text-xs font-semibold uppercase tracking-[0.25em] text-[#2C221E] shadow-lg transition-colors [writing-mode:vertical-rl] hover:bg-[#d4a91f] md:block"
    >
      <span className="rotate-180 inline-block">Request Custom Order</span>
    </button>
  );
}
