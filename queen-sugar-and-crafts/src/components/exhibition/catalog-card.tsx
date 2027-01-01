"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { categories } from "@/data/catalog";
import { useHoverCapable } from "@/hooks/use-reduced-motion";
import { priceLine } from "@/lib/format";
import type { CatalogItem } from "@/types/catalog";

interface CatalogCardProps {
  item: CatalogItem;
  index: number;
  onOpen: (item: CatalogItem) => void;
  onInquire: (item: CatalogItem) => void;
}

/** Gallery card: uniform 4:5 photo in a gold frame that draws in on hover, centered caption below. */
export function CatalogCard({ item, index, onOpen, onInquire }: CatalogCardProps) {
  const hoverCapable = useHoverCapable();
  const [hovering, setHovering] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);

  const imageSrc = item.type === "image" ? item.src : item.poster;
  const categoryLabel = categories.find((c) => c.id === item.category)?.label;
  const showPreview =
    item.type === "video" && Boolean(item.videoSrc) && hoverCapable && hovering && !previewFailed;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
        aria-label={`View ${item.title}${item.type === "video" ? " (video)" : ""}`}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-surface shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)]"
      >
        {imageFailed ? (
          <span className="absolute inset-0 flex items-center justify-center p-6 text-center font-serif text-2xl text-foreground/70">
            {item.title}
          </span>
        ) : (
          <Image
            src={imageSrc}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            quality={80}
            onError={() => setImageFailed(true)}
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110 group-focus-visible:scale-110"
          />
        )}

        {showPreview && item.type === "video" ? (
          <video
            src={item.videoSrc}
            poster={item.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            onError={() => setPreviewFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}

        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
        <span
          aria-hidden
          className="absolute inset-6 border border-gold/0 transition-all duration-700 group-hover:inset-4 group-hover:border-gold/80 group-focus-visible:inset-4 group-focus-visible:border-gold/80"
        />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-10 translate-y-3 text-center font-display text-xs uppercase tracking-[0.35em] text-white opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          View design
        </span>

        {item.type === "video" ? (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-black/70 px-3 py-1.5 font-display text-[0.65rem] uppercase tracking-[0.2em] text-white">
            <Play className="h-3 w-3 fill-current" aria-hidden /> Video
          </span>
        ) : null}
      </button>

      <div className="px-2 pt-6 text-center">
        {categoryLabel ? (
          <p className="font-display text-[0.65rem] uppercase tracking-[0.3em] text-gold">{categoryLabel}</p>
        ) : null}
        <h3 className="mt-2 font-serif text-[1.7rem] leading-tight">{item.title}</h3>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-foreground/70">{item.description}</p>
        <p className="mt-3 font-serif text-base italic text-foreground/80">{priceLine(item)}</p>
        <button
          type="button"
          onClick={() => onInquire(item)}
          className="mt-4 inline-flex min-h-11 items-center border-b border-gold/60 pb-1 font-display text-[0.7rem] uppercase tracking-[0.25em] text-gold transition-colors hover:border-gold hover:text-foreground"
        >
          Inquire About This Design
          <span className="sr-only">: {item.title}</span>
        </button>
      </div>
    </motion.article>
  );
}
