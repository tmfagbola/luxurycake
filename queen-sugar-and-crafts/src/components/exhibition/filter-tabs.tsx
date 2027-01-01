"use client";

import { Tabs } from "radix-ui";
import { categories } from "@/data/catalog";
import type { CategoryId } from "@/types/catalog";

export type Filter = "all" | CategoryId;

const options: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...categories];

interface FilterTabsProps {
  value: Filter;
  onChange: (value: Filter) => void;
  children: React.ReactNode;
}

/** Radix Tabs: arrow-key navigation and tablist semantics built in. */
export function FilterTabs({ value, onChange, children }: FilterTabsProps) {
  return (
    <Tabs.Root value={value} onValueChange={(v) => onChange(v as Filter)}>
      <div className="-mx-5 overflow-x-auto px-5 pb-2 md:mx-0 md:overflow-visible md:px-0">
        <Tabs.List aria-label="Filter the exhibition" className="mx-auto flex w-max gap-7 md:flex-wrap md:justify-center md:gap-10">
          {options.map((o) => (
            <Tabs.Trigger
              key={o.id}
              value={o.id}
              className="relative h-11 whitespace-nowrap font-display text-xs uppercase tracking-[0.22em] text-foreground/70 transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:text-foreground data-[state=active]:text-gold data-[state=active]:after:scale-x-100"
            >
              {o.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>
      <Tabs.Content value={value} className="mt-10 focus-visible:outline-offset-8">
        {children}
      </Tabs.Content>
    </Tabs.Root>
  );
}
