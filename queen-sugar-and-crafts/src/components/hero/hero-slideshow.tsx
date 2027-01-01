"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export interface Slide {
  image: string;
  position: string;
  eyebrow: string;
  alt: string;
}

const INTERVAL_MS = 6000;

/** Slideshow state: current index, pause, and whether it is auto-advancing. */
export function useSlideshow(count: number) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = !paused && !reduced && count > 1;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearInterval(id);
  }, [running, count]);

  return { index, setIndex, paused, setPaused, running, reduced };
}

/** Cross-fading images with a slow zoom. Place inside a positioned, clipped container. */
export function SlideImages({
  slides,
  index,
  running,
  sizes,
}: {
  slides: readonly Slide[];
  index: number;
  running: boolean;
  sizes: string;
}) {
  return (
    <div className="absolute inset-0">
      {slides.map((s, i) => (
        <div
          key={s.image}
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
        >
          <div className={cn("absolute inset-0", i === index && running && "animate-kenburns")}>
            <Image
              src={s.image}
              alt={i === index ? s.alt : ""}
              fill
              sizes={sizes}
              quality={85}
              preload={i === 0}
              loading={i === 0 ? "eager" : undefined}
              fetchPriority={i === 0 ? "high" : undefined}
              style={{ objectPosition: s.position }}
              className="object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Diamond dots and a pause button. */
export function SlideControls({
  count,
  index,
  setIndex,
  paused,
  setPaused,
  reduced,
  className,
}: {
  count: number;
  index: number;
  setIndex: (i: number) => void;
  paused: boolean;
  setPaused: (fn: (p: boolean) => boolean) => void;
  reduced: boolean;
  className?: string;
}) {
  if (count < 2) return null;
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <ul className="flex items-center gap-1" aria-label="Choose a photo">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1} of ${count}`}
              aria-current={i === index}
              className="flex h-9 w-9 items-center justify-center"
            >
              <span
                className={cn(
                  "block rotate-45 border border-gold transition-all duration-500",
                  i === index ? "h-3 w-3 bg-gold" : "h-2 w-2 bg-transparent",
                )}
              />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play slideshow" : "Pause slideshow"}
        className="inline-flex h-9 w-9 items-center justify-center text-gold/80 hover:text-gold"
      >
        {paused || reduced ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
      </button>
    </div>
  );
}
