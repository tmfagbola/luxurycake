"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EmbedPlayer } from "@/components/media/embed-player";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formatPrice } from "@/lib/format";
import { parseEmbedUrl } from "@/lib/media";
import type { CatalogItem } from "@/types/catalog";

interface LightboxProps {
  items: CatalogItem[];
  activeId: string | null;
  onChange: (id: string | null) => void;
  onInquire: (item: CatalogItem) => void;
}

export function Lightbox({ items, activeId, onChange, onInquire }: LightboxProps) {
  const index = items.findIndex((i) => i.id === activeId);
  const item = index >= 0 ? items[index] : undefined;
  const hasMany = items.length > 1;

  function go(delta: number) {
    if (!hasMany || index < 0) return;
    onChange(items[(index + delta + items.length) % items.length].id);
  }

  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onChange(null)}>
      {item ? (
        <DialogContent
          closeLabel="Close viewer"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          className="inset-0 grid grid-rows-[minmax(0,1fr)_auto] overflow-y-auto bg-foreground text-background lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-1"
        >
          <div className="relative min-h-[50svh] bg-black/30 lg:min-h-0">
            <LightboxMedia key={item.id} item={item} />
            {hasMany ? (
              <>
                <Button
                  variant="light"
                  size="icon"
                  aria-label="Previous design"
                  onClick={() => go(-1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 opacity-90"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </Button>
                <Button
                  variant="light"
                  size="icon"
                  aria-label="Next design"
                  onClick={() => go(1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 opacity-90"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </Button>
              </>
            ) : null}
          </div>

          <div className="flex flex-col justify-center gap-4 p-6 lg:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-accent-warm">
              {index + 1} of {items.length}
            </p>
            <DialogTitle className="font-serif text-3xl leading-tight">{item.title}</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-background/85">
              {item.description}
            </DialogDescription>
            <p className="text-sm">
              <span className="font-semibold">From {formatPrice(item.startingPrice)}</span>
              <span className="text-background/75"> · {item.servings}</span>
            </p>
            <Button variant="light" size="lg" onClick={() => onInquire(item)} className="mt-2 w-full">
              Inquire About This Design
            </Button>
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  );
}

function LightboxMedia({ item }: { item: CatalogItem }) {
  const [failed, setFailed] = useState(false);

  if (item.type === "image") {
    return failed ? (
      <Fallback title={item.title} />
    ) : (
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(min-width: 1024px) 70vw, 100vw"
        quality={85}
        onError={() => setFailed(true)}
        className="object-contain p-2 lg:p-6"
      />
    );
  }

  if (item.videoSrc && !failed) {
    return (
      <video
        src={item.videoSrc}
        poster={item.poster}
        controls
        autoPlay
        playsInline
        preload="metadata"
        aria-label={item.alt}
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-contain"
      />
    );
  }

  if (item.embedUrl && parseEmbedUrl(item.embedUrl)) {
    return <EmbedPlayer url={item.embedUrl} title={item.alt} />;
  }

  return (
    <Image src={item.poster} alt={item.alt} fill sizes="70vw" className="object-contain p-2 lg:p-6" />
  );
}

function Fallback({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-8 text-center font-serif text-2xl text-background/80">
      {title}
    </div>
  );
}
