"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Ornament } from "@/components/ui/ornament";
import { Reveal } from "@/components/ui/reveal";
import { FILLINGS, FINISHES, SIZES, SPONGES } from "@/data/order-options";
import { siteConfig } from "@/data/site";
import { useOrderStore } from "@/store/order-store";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-sm uppercase tracking-[0.25em] text-gold">{title}</h3>
      <ul className="mt-6 space-y-4">{children}</ul>
    </div>
  );
}

function Diamond() {
  return <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rotate-45 bg-gold" />;
}

/** Cake menu in the style of a restaurant menu: dotted leaders on a dark photo background. */
export function MenuSection() {
  const openOrder = useOrderStore((s) => s.openOrder);
  const { menu } = siteConfig;

  return (
    <section id="menu" aria-labelledby="menu-title" className="theme-dark relative isolate overflow-hidden bg-background">
      <Image src={menu.image} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35 blur-[2px]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-background/70" />

      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <Reveal className="text-center">
          <p className="font-script text-4xl text-gold md:text-5xl">{menu.script}</p>
          <h2 id="menu-title" className="mt-2 font-display text-3xl uppercase tracking-[0.12em] md:text-5xl">
            {menu.heading}
          </h2>
          <Ornament className="mt-6" />
          <p className="mx-auto mt-6 max-w-md text-foreground/80">{menu.intro}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 grid gap-14 md:grid-cols-3">
          <Column title="Sizes">
            {SIZES.map((s) => (
              <li key={s.id} className="flex items-baseline gap-2">
                <span className="font-serif text-xl">{s.label}</span>
                <span aria-hidden className="flex-1 border-b border-dotted border-foreground/40" />
                <span className="whitespace-nowrap text-sm text-foreground/80">{s.servings}</span>
              </li>
            ))}
          </Column>

          <Column title="Sponges">
            {SPONGES.map((s) => (
              <li key={s.id} className="flex gap-3">
                <Diamond />
                <span className="font-serif text-xl">{s.label}</span>
              </li>
            ))}
          </Column>

          <div className="space-y-12">
            <Column title="Fillings">
              {FILLINGS.map((f) => (
                <li key={f.id} className="flex gap-3">
                  <Diamond />
                  <span className="font-serif text-xl">{f.label}</span>
                </li>
              ))}
            </Column>
            <Column title="Finishes">
              {FINISHES.map((f) => (
                <li key={f.id} className="flex gap-3">
                  <Diamond />
                  <span className="font-serif text-xl">{f.label}</span>
                </li>
              ))}
            </Column>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-16 text-center">
          <Button variant="gold" size="lg" className="rounded-none" onClick={() => openOrder()}>
            Build Your Cake
          </Button>
          <p className="mt-4 text-sm text-foreground/70">Prices depend on size, design and detail. We quote after your inquiry.</p>
        </Reveal>
      </div>
    </section>
  );
}
