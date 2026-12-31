"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useOrderStore } from "@/store/order-store";

/** Respects the OS reduced-motion setting everywhere and restores the saved order draft. */
export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useOrderStore.persist.rehydrate();
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
