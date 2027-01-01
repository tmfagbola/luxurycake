import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type IconProps = { className?: string };

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function ThreadsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M16.5 11.2c-.3-2.6-2-4-4.5-4-2.8 0-4.6 2.1-4.6 5 0 3.2 2 5.3 5 5.3 2.6 0 4.4-1.5 4.4-3.6 0-1.9-1.6-3.1-3.9-3.1-1.8 0-3 .9-3 2.2 0 1.1.9 1.9 2.2 1.9 2 0 3.1-1.6 3.1-4.4" />
      <path d="M12 21c5 0 8.5-3.3 8.5-9S17 3 12 3 3.5 6.3 3.5 12 7 21 12 21Z" />
    </svg>
  );
}

function TikTokIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.6 2.2 4.4 5 4.6" />
    </svg>
  );
}

const { contact } = siteConfig;

const LINKS = [
  { name: "Instagram", href: contact.instagramUrl, handle: contact.instagramHandle, Icon: InstagramIcon },
  { name: "Threads", href: contact.threadsUrl, handle: contact.threadsHandle, Icon: ThreadsIcon },
  { name: "TikTok", href: contact.tiktokUrl, handle: contact.tiktokHandle, Icon: TikTokIcon },
] as const;

/** Diamond-shaped social buttons. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-5", className)} aria-label="Follow us">
      {LINKS.map(({ name, href, handle, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} ${handle} (opens in a new tab)`}
            title={`${name} ${handle}`}
            className="group flex h-11 w-11 rotate-45 items-center justify-center border border-gold/70 transition-colors hover:bg-gold"
          >
            <Icon className="h-4 w-4 -rotate-45 text-gold group-hover:text-[#2C221E]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
