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

interface HeroSlideshowProps {
  slides: readonly Slide[];
  onChange?: (index: number) => void;
}

const INTERVAL_MS = 6500;

/** Cross-fading photo slideshow with a slow zoom, dots, and a pause button. */
export function HeroSlideshow({ slides, onChange }: HeroSlideshowProps) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = !paused && !reduced && slides.length > 1;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [running, slides.length]);

  useEffect(() => {
    onChange?.(index);
  }, [index, onChange]);

  return (
    <>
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
                sizes="100vw"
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

      {slides.length > 1 ? (
        <div className="absolute bottom-6 right-5 z-20 flex items-center gap-3 md:right-8">
          <ul className="flex items-center gap-2" aria-label="Choose a photo">
            {slides.map((s, i) => (
              <li key={s.image}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show photo ${i + 1} of ${slides.length}`}
                  aria-current={i === index}
                  className="flex h-8 w-8 items-center justify-center"
                >
                  <span
                    className={cn(
                      "block h-2.5 w-2.5 rotate-45 border border-gold transition-colors",
                      i === index ? "bg-gold" : "bg-transparent",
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-foreground backdrop-blur hover:bg-background"
          >
            {paused || reduced ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      ) : null}
    </>
  );
}
