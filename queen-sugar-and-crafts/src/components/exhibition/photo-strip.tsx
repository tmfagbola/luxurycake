"use client";

import Image from "next/image";
import { catalog, categories } from "@/data/catalog";
import { useUiStore } from "@/store/ui-store";

/** Full-bleed strip of four photographs. Each links back to its category in the exhibition. */
export function PhotoStrip() {
  const setFilter = useUiStore((s) => s.setFilter);
  // One photograph per category, so the strip shows the full range.
  const picks = categories
    .map((c) => catalog.find((i) => i.category === c.id && i.type === "image"))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  return (
    <section aria-label="From our kitchen" className="grid grid-cols-2 md:grid-cols-4">
      {picks.map((item) => (
        <a
          key={item.id}
          href="#exhibition"
          onClick={() => setFilter(item.category)}
          className="group relative block aspect-[3/4] overflow-hidden bg-surface"
        >
          {item.type === "image" ? (
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : null}
          <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-5 text-sm uppercase tracking-[0.18em] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
            {item.title}
          </span>
        </a>
      ))}
    </section>
  );
}
