import Image from "next/image";
import { Hand, Sparkles, Wheat, type LucideIcon } from "lucide-react";
import { AmbientVideo } from "@/components/media/ambient-video";
import { MediaFrame } from "@/components/media/media-frame";
import { siteConfig } from "@/data/site";

const icons: Record<(typeof siteConfig.craft.pillars)[number]["icon"], LucideIcon> = {
  wheat: Wheat,
  hand: Hand,
  sparkles: Sparkles,
};

export function Craftsmanship() {
  const { craft } = siteConfig;
  const hasVideo = Boolean(craft.video.videoSrc || craft.video.embedUrl);

  return (
    <section id="craft" aria-labelledby="craft-title" className="bg-surface py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-6">
          <p className="font-script text-4xl text-accent-strong md:text-5xl">{craft.eyebrow}</p>
          <h2 id="craft-title" className="mt-2 text-3xl font-semibold uppercase leading-snug tracking-[0.14em] md:text-4xl">
            {craft.heading}
          </h2>
          <div aria-hidden className="mt-6 flex items-center gap-3">
            <span className="h-2 w-2 rotate-45 bg-gold" />
            <span className="h-px w-16 bg-gold/70" />
          </div>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">{craft.story}</p>

          <ul className="mt-10 space-y-6">
            {craft.pillars.map((p) => {
              const Icon = icons[p.icon];
              return (
                <li key={p.title} className="flex gap-4">
                  <span className="mt-1 inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-gold/60 text-gold">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em]">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/75">{p.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <blockquote className="mt-10 border-l-2 border-gold pl-5 font-serif text-xl italic text-foreground/90">
            {craft.quote}
          </blockquote>
        </div>

        <figure className="lg:col-span-6">
          <MediaFrame aspect="aspect-[3/4] lg:aspect-[9/13]">
            {hasVideo ? (
              <AmbientVideo
                poster={craft.video.poster}
                posterAlt={craft.video.alt}
                videoSrc={craft.video.videoSrc}
                embedUrl={craft.video.embedUrl}
                lazy
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            ) : (
              <Image
                src={craft.video.poster}
                alt={craft.video.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            )}
          </MediaFrame>
          <figcaption className="mt-4 text-center text-sm text-foreground/70">{hasVideo ? craft.video.caption : craft.video.stillCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
