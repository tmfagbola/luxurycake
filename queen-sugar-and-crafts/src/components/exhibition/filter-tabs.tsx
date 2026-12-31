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
        <Tabs.List aria-label="Filter the exhibition" className="flex w-max gap-2 md:w-auto md:flex-wrap md:justify-center">
          {options.map((o) => (
            <Tabs.Trigger
              key={o.id}
              value={o.id}
              className="h-11 whitespace-nowrap rounded-full border border-line px-5 text-sm transition-colors hover:bg-foreground/5 data-[state=active]:border-foreground data-[state=active]:bg-foreground data-[state=active]:text-background"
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
