"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { catalog, categories } from "@/data/catalog";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui-store";
import type { CatalogItem, ImageItem } from "@/types/catalog";

/** Up to `max` photos, taking one from each category in turn so the strip shows the full range. */
function pickPhotos(max: number): ImageItem[] {
  const lists = categories.map((c) =>
    catalog.filter((i): i is ImageItem => i.type === "image" && i.category === c.id),
  );
  const out: ImageItem[] = [];
  for (let n = 0; out.length < max && lists.some((l) => n < l.length); n++) {
    for (const l of lists) if (l[n] && out.length < max) out.push(l[n]);
  }
  return out;
}

const photos = pickPhotos(12);

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous photos" : "Next photos"}
      className={cn(
        "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 rotate-45 items-center justify-center border border-gold bg-background/70 text-gold backdrop-blur transition-colors hover:bg-gold hover:text-[#2C221E] md:flex",
        dir === "prev" ? "left-5" : "right-5",
      )}
    >
      <Icon className="h-5 w-5 -rotate-45" aria-hidden />
    </button>
  );
}

/** Full-bleed, swipeable photo carousel. Each photo links to its category in the exhibition. */
export function PhotoCarousel() {
  const setFilter = useUiStore((s) => s.setFilter);
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setPages(Math.max(1, Math.round(el.scrollWidth / el.clientWidth)));
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  function scrollByPage(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  }

  function open(item: CatalogItem) {
    setFilter(item.category);
  }

  return (
    <section aria-label="From our kitchen" className="theme-dark relative bg-background">
      <ul
        ref={trackRef}
        onScroll={measure}
        tabIndex={0}
        aria-label="Photo carousel"
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((item) => (
          <li key={item.id} className="w-1/2 flex-none snap-start md:w-1/4">
            <a
              href="#exhibition"
              onClick={() => open(item)}
              className="group relative block aspect-[3/4] overflow-hidden bg-surface"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-[900ms] group-hover:scale-110"
              />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-transparent to-transparent p-5 text-sm uppercase tracking-[0.18em] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                {item.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <ArrowButton dir="prev" onClick={() => scrollByPage(-1)} />
      <ArrowButton dir="next" onClick={() => scrollByPage(1)} />
      {pages > 1 ? (
        <div aria-hidden className="flex justify-center gap-3 py-5">
          {Array.from({ length: pages }, (_, i) => (
            <span
              key={i}
              className={cn("h-2.5 w-2.5 rotate-45 border border-gold", i === page ? "bg-gold" : "bg-transparent")}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
