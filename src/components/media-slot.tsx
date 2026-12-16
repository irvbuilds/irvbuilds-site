import Image from "next/image";
import { PlayIcon } from "@/components/pixel-icons";
import { DemoVideo } from "@/components/demo-video";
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
    return (
      <DemoVideo
        src={media.src}
        poster={media.poster}
        label={media.label}
        width={media.width}
        height={media.height}
      />
    );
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
