"use client";

import { useEffect, useRef } from "react";

/**
 * Muted, inline, looping demo clip. Autoplays unless the visitor prefers reduced motion,
 * in which case it stays paused on the poster (and rewinds if the preference changes).
 */
export function DemoVideo({
  src,
  poster,
  label,
  width,
  height,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) {
        // The autoplay attribute may already have started playback before hydration.
        // Reloading resets the element so the poster shows again instead of a video frame.
        video.pause();
        video.autoplay = false;
        video.load();
      } else {
        video.autoplay = true;
        video.play().catch(() => {});
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
