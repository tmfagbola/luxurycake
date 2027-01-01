import { Clock, MapPin } from "lucide-react";
import { CrownMark } from "@/components/ui/crown-mark";
import { siteConfig } from "@/data/site";
import { WhatsAppChatButton } from "./whatsapp-chat-button";

export function Footer() {
  return (
    <footer className="theme-dark bg-royal border-t border-gold/30">
      <div className="mx-auto max-w-7xl px-5 py-16 text-center md:px-8">
        <CrownMark className="mx-auto h-10 w-16" />
        <p className="mt-3 font-script text-3xl text-gold">eat what you love</p>
        <p className="mt-1 font-display text-sm uppercase tracking-[0.3em]">{siteConfig.name}</p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-foreground/75">{siteConfig.tagline}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram (opens in a new tab)"
            className="group flex h-11 w-11 rotate-45 items-center justify-center border border-gold/70 transition-colors hover:bg-gold"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 -rotate-45 text-gold group-hover:text-[#2C221E]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
            </svg>
          </a>
          <WhatsAppChatButton />
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-10 border-t border-line pt-10 text-left sm:grid-cols-2">
          <div>
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em]">
              <Clock className="h-4 w-4 text-gold" aria-hidden /> Business hours
            </h2>
            <dl className="mt-4 space-y-2 text-sm">
              {siteConfig.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-line pb-2">
                  <dt className="text-foreground/75">{h.days}</dt>
                  <dd>{h.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em]">
              <MapPin className="h-4 w-4 text-gold" aria-hidden /> Pickup location
            </h2>
            <address className="mt-4 text-sm not-italic leading-relaxed">{siteConfig.pickup.address}</address>
            <p className="mt-2 text-sm text-foreground/70">{siteConfig.pickup.notes}</p>
            <a
              href={siteConfig.pickup.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm underline underline-offset-4 hover:text-gold"
            >
              Open in Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-line px-5 py-6 text-center text-xs leading-relaxed text-foreground/65">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <p className="mx-auto mt-2 max-w-2xl">
          All photographs, videos, cake designs and text on this website belong to {siteConfig.name}. You may not
          copy, reproduce or use them without written permission.
        </p>
        <p className="mt-2">
          <a href="/privacy" className="underline underline-offset-4 hover:text-gold">
            Privacy Notice
          </a>
        </p>
      </div>
    </footer>
  );
}
