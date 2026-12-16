import { XIcon } from "@/components/pixel-icons";
import { site } from "@/content/site";

export function XLink({ label }: { label: string }) {
  return (
    <a className="xlink" href={site.xUrl} target="_blank" rel="noopener noreferrer">
      <XIcon />
      <span>{label}</span>
    </a>
  );
}
