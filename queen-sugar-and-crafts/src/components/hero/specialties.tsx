"use client";

import { CakeSlice, Cookie, Flower2, Scissors, type LucideIcon } from "lucide-react";
import { Ornament } from "@/components/ui/ornament";
import type { Filter } from "@/components/exhibition/filter-tabs";
import { useUiStore } from "@/store/ui-store";

const items: { filter: Filter; icon: LucideIcon; title: string; text: string }[] = [
  { filter: "wedding", icon: Flower2, title: "Wedding Cakes", text: "Tiered showpieces, hand-piped and finished in gold." },
  { filter: "celebration", icon: CakeSlice, title: "Celebration Cakes", text: "Birthdays, christenings and every reason to gather." },
  { filter: "cupcakes", icon: Cookie, title: "Cupcakes & Treats", text: "Small boxes of big flavor for tables and gifts." },
  { filter: "crafts", icon: Scissors, title: "Handmade Crafts", text: "Sugar flowers, toppers and keepsakes made to match." },
];

export function Specialties() {
  const setFilter = useUiStore((s) => s.setFilter);
  return (
    <section id="specialties" aria-labelledby="specialties-title" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <h2 id="specialties-title" className="sr-only">
        Our specialties
      </h2>
      <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ filter, icon: Icon, title, text }) => (
          <li key={title} className="text-center">
            <a
              href="#exhibition"
              onClick={() => setFilter(filter)}
              className="group mx-auto flex max-w-[16rem] flex-col items-center"
            >
              <Icon className="h-14 w-14 text-gold transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={0.9} aria-hidden />
              <span className="mt-6 text-sm font-semibold uppercase tracking-[0.2em]">{title}</span>
              <span className="mt-3 text-sm leading-relaxed text-foreground/75">{text}</span>
              <span className="mt-4 text-xs uppercase tracking-[0.2em] text-accent-strong opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                View designs
              </span>
            </a>
          </li>
        ))}
      </ul>
      <Ornament className="mt-16" />
    </section>
  );
}
