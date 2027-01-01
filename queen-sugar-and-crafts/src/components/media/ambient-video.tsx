"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useInView } from "@/hooks/use-in-view";
import { parseEmbedUrl } from "@/lib/media";
import { cn } from "@/lib/utils";
import { EmbedPlayer } from "./embed-player";

interface AmbientVideoProps {
  poster: string;
  posterAlt: string;
  videoSrc?: string;
  embedUrl?: string;
  /** Marks the poster as the LCP image. Use for the hero only. */
  priority?: boolean;
  /** Wait until near the viewport before loading the video file. */
  lazy?: boolean;
  /** Show pause/play and mute buttons. */
  showControls?: boolean;
  sizes?: string;
  /** CSS object-position for the poster, for example "50% 20%". */
  posterPosition?: string;
  className?: string;
}

function prefersDataSaver(): boolean {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return nav.connection?.saveData === true;
}

export function AmbientVideo({
  poster,
  posterAlt,
  videoSrc,
  embedUrl,
  priority = false,
  lazy = false,
  showControls = true,
  sizes = "100vw",
  posterPosition = "center",
  className,
}: AmbientVideoProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(wrapRef);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  const embed = embedUrl && !videoSrc ? parseEmbedUrl(embedUrl) : null;
  const useVideoFile = Boolean(videoSrc) && !failed;
  const shouldLoad = useVideoFile && (!lazy || inView);

  // Autoplay (muted) unless the user prefers reduced motion or data saving.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !shouldLoad) return;
    if (reducedMotion || prefersDataSaver()) {
      v.pause();
      return;
    }
    v.play().catch(() => {
      /* Autoplay blocked: the poster and play button remain. */
    });
  }, [shouldLoad, reducedMotion]);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => undefined);
    else v.pause();
  }

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }

  return (
    <div ref={wrapRef} className={cn("absolute inset-0 overflow-hidden bg-surface", className)}>
      <Image
        src={poster}
        alt={posterAlt}
        fill
        sizes={sizes}
        preload={priority}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        quality={85}
        style={{ objectPosition: posterPosition }}
        className="object-cover"
      />

      {embed && embedUrl ? <EmbedPlayer url={embedUrl} title={posterAlt} /> : null}

      {shouldLoad ? (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={poster}
          muted
          loop
          playsInline
          preload={priority ? "auto" : "metadata"}
          aria-label={posterAlt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            playing ? "opacity-100" : "opacity-0",
          )}
        />
      ) : null}

      {showControls && shouldLoad ? (
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button
            type="button"
            onClick={togglePlay}
           
            aria-label={playing ? "Pause video" : "Play video"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-background/85 text-foreground backdrop-blur transition-colors hover:bg-background"
          >
            {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
           
            aria-label={muted ? "Unmute video" : "Mute video"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-background/85 text-foreground backdrop-blur transition-colors hover:bg-background"
          >
            {muted ? <VolumeX className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      ) : null}
    </div>
  );
}
