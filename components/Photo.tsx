import Image from "next/image";
import { MountainArt } from "@/components/MountainArt";
import type { Art } from "@/lib/catalog";

/**
 * Shows a photo if `src` is set, otherwise the mountain illustration.
 * Fills its (relatively positioned) parent.
 */
export function Photo({
  src,
  art,
  alt = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  preload = false,
  className = "",
}: {
  src: string | null;
  art: Art;
  alt?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
}) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${className}`} />;
  }
  return (
    <MountainArt
      shape={art.shape}
      palette={art.palette}
      className={`absolute inset-0 size-full ${className}`}
    />
  );
}
