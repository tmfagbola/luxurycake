import { parseEmbedUrl } from "@/lib/media";
import { cn } from "@/lib/utils";

interface EmbedPlayerProps {
  url: string;
  title: string;
  className?: string;
}

/** Iframe for allow-listed hosts only. Renders nothing for any other URL. */
export function EmbedPlayer({ url, title, className }: EmbedPlayerProps) {
  const src = parseEmbedUrl(url);
  if (!src) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[EmbedPlayer] Blocked unsupported embed URL: ${url}`);
    }
    return null;
  }
  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className={cn("absolute inset-0 h-full w-full border-0", className)}
    />
  );
}
