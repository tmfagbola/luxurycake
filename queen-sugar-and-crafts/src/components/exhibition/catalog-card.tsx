"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/catalog";
import { useHoverCapable } from "@/hooks/use-reduced-motion";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CardAspect, CatalogItem } from "@/types/catalog";

const aspectClass: Record<CardAspect, string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
};

interface CatalogCardProps {
  item: CatalogItem;
  index: number;
  onOpen: (item: CatalogItem) => void;
  onInquire: (item: CatalogItem) => void;
}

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay: Math.min(index, 5) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 break-inside-avoid"
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
        aria-label={`View ${item.title}${item.type === "video" ? " (video)" : ""}`}
        className={cn(
          "group relative block w-full overflow-hidden rounded-2xl bg-surface shadow-md shadow-foreground/10",
          aspectClass[item.aspect],
        )}
      >
        {imageFailed ? (
          <span className="absolute inset-0 flex items-center justify-center bg-surface p-6 text-center font-serif text-xl text-foreground/70">
            {item.title}
          </span>
        ) : (
          <Image
            src={imageSrc}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            quality={75}
            onError={() => setImageFailed(true)}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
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

        {item.type === "video" ? (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-foreground/80 px-3 py-1.5 text-xs font-medium text-background backdrop-blur">
            <Play className="h-3 w-3 fill-current" aria-hidden /> Video
          </span>
        ) : null}
        <span aria-hidden className="pointer-events-none absolute inset-2 rounded-xl border border-gold/0 transition-colors duration-500 group-hover:border-gold/70" />
      </button>

      <div className="px-1 pt-4">
        {categoryLabel ? (
          <p className="text-xs uppercase tracking-[0.18em] text-accent-strong">{categoryLabel}</p>
        ) : null}
        <h3 className="mt-1 font-serif text-2xl leading-tight">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/75">{item.description}</p>
        <p className="mt-3 text-sm">
          <span className="font-semibold">From {formatPrice(item.startingPrice)}</span>
          <span className="text-foreground/70"> · {item.servings}</span>
        </p>
        <Button variant="secondary" size="sm" className="mt-4" onClick={() => onInquire(item)}>
          Inquire About This Design
          <span className="sr-only">: {item.title}</span>
        </Button>
      </div>
    </motion.article>
  );
}
