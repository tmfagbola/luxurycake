"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { AmbientVideo } from "@/components/media/ambient-video";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { useOrderStore } from "@/store/order-store";
import { HeroSlideshow } from "./hero-slideshow";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const openOrder = useOrderStore((s) => s.openOrder);
  const { hero } = siteConfig;
  const hasVideo = Boolean(hero.videoSrc || hero.embedUrl);
  const [slide, setSlide] = useState(0);
  const eyebrow = hasVideo ? "Bespoke cakes & handmade crafts" : hero.slides[slide]?.eyebrow;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="theme-dark relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-background"
    >
      {hasVideo ? (
        <AmbientVideo
          poster={hero.poster}
          posterAlt={hero.posterAlt}
          videoSrc={hero.videoSrc}
          embedUrl={hero.embedUrl}
          posterPosition={hero.posterPosition}
          priority
          sizes="100vw"
        />
      ) : (
        <HeroSlideshow slides={hero.slides} onChange={setSlide} />
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/80" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-32 text-center"
      >
        <p className="min-h-4 text-xs uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
        <h1 id="hero-title" className="mt-6 font-script leading-[0.85]">
          <span className="block text-[4.25rem] text-gold sm:text-8xl lg:text-[9rem]">Queen Sugar</span>
          <span className="block text-6xl text-foreground sm:ml-24 sm:text-7xl lg:ml-40 lg:text-[7rem]">
            and Crafts
          </span>
        </h1>
        <p className="mt-8 max-w-md text-base leading-relaxed text-foreground/90 md:text-lg">{siteConfig.tagline}</p>
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <Button asChild size="lg" variant="gold" className="w-full rounded-none sm:w-auto">
            <a href="#exhibition">Explore Exhibition</a>
          </Button>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => openOrder()}
            className="w-full rounded-none border-foreground/70 uppercase tracking-[0.16em] sm:w-auto"
          >
            Request Custom Order
          </Button>
        </div>
      </motion.div>

      <a
        href="#specialties"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-foreground/80 hover:text-gold md:block"
      >
        <ChevronDown className="h-8 w-8 animate-bounce motion-reduce:animate-none" aria-hidden />
      </a>
    </section>
  );
}
