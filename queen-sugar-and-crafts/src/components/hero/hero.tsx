"use client";

import { motion, type Variants } from "framer-motion";
import { AmbientVideo } from "@/components/media/ambient-video";
import { Button } from "@/components/ui/button";
import { CrownMark } from "@/components/ui/crown-mark";
import { Ornament } from "@/components/ui/ornament";
import { siteConfig } from "@/data/site";
import { useOrderStore } from "@/store/order-store";
import { SlideControls, SlideImages, useSlideshow } from "./hero-slideshow";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

export function Hero() {
  const openOrder = useOrderStore((s) => s.openOrder);
  const { hero } = siteConfig;
  const hasVideo = Boolean(hero.videoSrc || hero.embedUrl);
  const show = useSlideshow(hero.slides.length);
  const eyebrow = hasVideo ? "Bespoke cakes & handmade crafts" : hero.slides[show.index]?.eyebrow;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="theme-dark bg-royal relative isolate overflow-hidden pt-24 text-foreground"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 pb-16 md:px-8 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-12 lg:gap-12 lg:pb-12">
        {/* Text */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left"
        >
          <motion.div variants={item}>
            <CrownMark className="mx-auto h-10 w-16 lg:mx-0" />
          </motion.div>
          <motion.p
            variants={item}
            aria-live="polite"
            className="mt-6 min-h-4 font-display text-[0.7rem] uppercase tracking-[0.4em] text-gold"
          >
            {eyebrow}
          </motion.p>
          <motion.h1 variants={item} id="hero-title" className="mt-5">
            <span className="text-gold-foil block font-display text-[2.9rem] uppercase leading-[1.02] tracking-[0.06em] sm:text-6xl lg:text-[5.4rem]">
              Queen Sugar
            </span>
            <span className="-mt-1 block font-script text-5xl leading-tight text-foreground sm:text-6xl lg:ml-2 lg:text-7xl">
              and Crafts
            </span>
          </motion.h1>
          <motion.div variants={item}>
            <Ornament align="start" className="mt-6 hidden lg:flex" />
            <Ornament className="mt-6 lg:hidden" />
          </motion.div>
          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-md font-serif text-xl italic leading-relaxed text-foreground/85 lg:mx-0 lg:text-2xl"
          >
            {siteConfig.tagline}
          </motion.p>
          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Button asChild size="lg" variant="gold" className="w-full rounded-none px-7 text-xs sm:w-auto sm:text-sm">
              <a href="#exhibition">Explore Exhibition</a>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => openOrder()}
              className="w-full rounded-none border-gold/60 px-7 font-display text-xs uppercase tracking-[0.2em] sm:w-auto sm:text-sm"
            >
              Request Custom Order
            </Button>
          </motion.div>
        </motion.div>

        {/* Arch-framed photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease }}
          className="order-1 lg:order-2 lg:col-span-6"
        >
          <div className="relative mx-auto aspect-[4/5] w-[72%] max-w-[26rem] sm:w-[52%] lg:w-[82%]">
            <div aria-hidden className="absolute -inset-3 rounded-t-full border border-gold/50 sm:-inset-4" />
            <div
              aria-hidden
              className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full border border-gold/25 sm:translate-x-7 sm:translate-y-7"
            />
            <div className="relative h-full overflow-hidden rounded-t-full bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-gold/70">
              {hasVideo ? (
                <AmbientVideo
                  poster={hero.poster}
                  posterAlt={hero.posterAlt}
                  videoSrc={hero.videoSrc}
                  embedUrl={hero.embedUrl}
                  posterPosition={hero.posterPosition}
                  priority
                  sizes="(min-width: 1024px) 40vw, 72vw"
                />
              ) : (
                <SlideImages
                  slides={hero.slides}
                  index={show.index}
                  running={show.running}
                  sizes="(min-width: 1024px) 40vw, 72vw"
                />
              )}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            </div>
          </div>
          {hasVideo ? null : (
            <SlideControls
              count={hero.slides.length}
              index={show.index}
              setIndex={show.setIndex}
              paused={show.paused}
              setPaused={show.setPaused}
              reduced={show.reduced}
              className="mt-5 lg:mt-8"
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
