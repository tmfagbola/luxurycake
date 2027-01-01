"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Ornament } from "@/components/ui/ornament";
import { Reveal } from "@/components/ui/reveal";
import { useUiStore } from "@/store/ui-store";
import { catalog } from "@/data/catalog";
import { useOrderStore } from "@/store/order-store";
import type { CatalogItem } from "@/types/catalog";
import { CatalogCard } from "./catalog-card";
import { FilterTabs } from "./filter-tabs";
import { Lightbox } from "./lightbox";

/** Designs shown before "View all". */
const INITIAL_COUNT = 9;

export function Exhibition() {
  const filter = useUiStore((s) => s.filter);
  const setFilter = useUiStore((s) => s.setFilter);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const openOrder = useOrderStore((s) => s.openOrder);

  const items = useMemo(
    () => (filter === "all" ? catalog : catalog.filter((i) => i.category === filter)),
    [filter],
  );

  function inquire(item: CatalogItem) {
    setActiveId(null);
    openOrder({ itemId: item.id });
  }

  return (
    <section id="exhibition" aria-labelledby="exhibition-title" className="theme-dark bg-royal">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
      <header className="mx-auto max-w-2xl text-center">
        <p className="font-script text-4xl text-gold md:text-5xl">the exhibition</p>
        <h2 id="exhibition-title" className="mt-2 font-display text-3xl uppercase tracking-[0.12em] md:text-5xl">
          Cakes &amp; crafts, shown as art
        </h2>
        <Ornament className="mt-6" />
        <p className="mt-6 text-foreground/75">
          A small selection of recent work. Every piece is made to order, so yours will be one of a kind.
        </p>
      </header>
      </Reveal>

      <div className="mt-12">
        <FilterTabs value={filter} onChange={setFilter}>
          {items.length === 0 ? (
            <p className="py-16 text-center text-foreground/70">
              Nothing here yet. Check back soon, or request a custom design.
            </p>
          ) : (
            <>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {(expanded ? items : items.slice(0, INITIAL_COUNT)).map((item, i) => (
                <CatalogCard
                  key={item.id}
                  item={item}
                  index={i}
                  onOpen={(it) => setActiveId(it.id)}
                  onInquire={inquire}
                />
              ))}
            </div>
            {items.length > INITIAL_COUNT ? (
              <div className="mt-16 text-center">
                <Button variant="secondary" size="lg" className="rounded-none border-gold/60 font-display uppercase tracking-[0.2em]" onClick={() => setExpanded((e) => !e)}>
                  {expanded ? "Show fewer designs" : `View all ${items.length} designs`}
                </Button>
              </div>
            ) : null}
            </>
          )}
        </FilterTabs>
      </div>

      <Lightbox items={items} activeId={activeId} onChange={setActiveId} onInquire={inquire} />
      </div>
    </section>
  );
}
