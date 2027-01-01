"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Crown, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-active-section";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { useOrderStore } from "@/store/order-store";
import { NAV_LINKS } from "./nav-links";

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const openOrder = useOrderStore((s) => s.openOrder);
  const hasDraft = useOrderStore((s) => Object.keys(s.draft).length > 0);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Transparent over the hero, solid glass after scrolling and on inner pages.
  const solid = scrolled || pathname !== "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn(
        "theme-dark fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500",
        solid ? "border-line bg-background/70 backdrop-blur-md" : "border-transparent bg-transparent",
      )}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/#top" className="flex items-center gap-2 whitespace-nowrap font-serif text-base tracking-tight sm:text-lg md:text-xl">
          <Crown className="hidden h-5 w-5 text-gold sm:block" aria-hidden />
          <span>{siteConfig.name}</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={l.href}
                aria-current={active === l.id ? "location" : undefined}
                className={cn(
                  "relative py-2 text-sm tracking-wide transition-colors hover:text-accent-strong",
                  active === l.id && "text-accent-strong after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="gold" onClick={() => openOrder()} className="relative rounded-none text-xs">
            <span aria-hidden className="sm:hidden">Order</span>
            <span aria-hidden className="hidden sm:inline">Order Inquiry</span>
            <span className="sr-only">Order Inquiry</span>
            {hasDraft ? (
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-background bg-foreground">
                <span className="sr-only">You have an order in progress</span>
              </span>
            ) : null}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-5 w-5" aria-hidden />
          </Button>
        </div>
      </nav>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent className="sm:max-w-xs" closeLabel="Close menu">
          <div className="px-6 pt-8">
            <SheetTitle className="font-serif text-2xl">{siteConfig.name}</SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
          </div>
          <ul className="mt-8 space-y-1 px-4">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-3 text-lg hover:bg-foreground/5"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </SheetContent>
      </Sheet>
    </header>
  );
}
