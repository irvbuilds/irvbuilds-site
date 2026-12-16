import Image from "next/image";
import { PlayIcon } from "@/components/pixel-icons";
import type { Media } from "@/content/projects";

/** Renders a media slot. Anything missing falls back to the dashed placeholder, never a broken box. */
export function MediaSlot({
  media,
  play = false,
  sizes,
}: {
  media: Media;
  play?: boolean;
  /** Responsive sizes hint so next/image serves a small variant. */
  sizes?: string;
}) {
  if (media.kind === "image") {
    return <Image
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      loading="lazy"
      sizes={sizes}
    />;
  }
  if (media.kind === "video") {
    // TODO(video): add muted/loop/playsinline playback with poster and a reduced-motion pause once clips are approved.
    return <video muted loop playsInline preload="none" poster={media.poster} aria-label={media.label} />;
  }
  return (
    <div className="slot" role="img" aria-label={media.ariaLabel}>
      {play && (
        <span className="slot-icon">
          <PlayIcon />
        </span>
      )}
      <span className="slot-label">{media.label}</span>
      {media.note && <span className="slot-note">{media.note}</span>}
    </div>
  );
}
