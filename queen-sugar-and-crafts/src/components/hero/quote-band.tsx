"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { useOrderStore } from "@/store/order-store";

/** Full-bleed photo band with a gentle parallax and a script quote. */
export function QuoteBand() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const { band } = siteConfig;
  const openOrder = useOrderStore((s) => s.openOrder);

  return (
    <section ref={ref} aria-label="Our promise" className="theme-dark relative flex h-[70svh] min-h-[22rem] items-center justify-center overflow-hidden bg-background">
      <motion.div style={reduced ? undefined : { y }} className="absolute -inset-y-[10%] inset-x-0">
        <Image src={band.image} alt={band.alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 px-6 text-center">
        <p className="font-script text-5xl text-gold md:text-7xl">{band.script}</p>
        <p className="mx-auto mt-4 max-w-xl text-sm uppercase leading-relaxed tracking-[0.25em] text-foreground md:text-base">
          {band.quote}
        </p>
        <Button variant="gold" size="lg" className="mt-8 rounded-none" onClick={() => openOrder()}>
          Request Custom Order
        </Button>
      </div>
    </section>
  );
}
