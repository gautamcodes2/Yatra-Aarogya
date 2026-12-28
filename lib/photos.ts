/**
 * Server-only helpers that discover trek photos on disk, so adding photos
 * never needs a code change:
 *
 *   public/treks/<slug>/cover.jpg            ← card + header photo (optional)
 *   public/treks/<slug>/gallery/*.jpg        ← gallery, sorted by file name
 *   public/treks/<slug>/gallery/captions.json ← optional { "file.jpg": "Caption" }
 *
 * Only import this from Server Components (it uses node:fs).
 */
import fs from "node:fs";
import path from "node:path";
import { findImage } from "@/lib/images";

export type Photo = { src: string; alt: string };

const IMAGE_FILE = /\.(jpe?g|png|webp|avif)$/i;
const COVER_NAMES = ["cover.jpg", "cover.jpeg", "cover.png", "cover.webp", "cover.avif"];

/** Photos can live in public/packages/<slug>/ or (older layout) public/treks/<slug>/. */
const PHOTO_ROOTS = ["packages", "treks"];

function rootFor(slug: string): string {
  return (
    PHOTO_ROOTS.find((root) => fs.existsSync(path.join(process.cwd(), "public", root, slug))) ?? PHOTO_ROOTS[0]
  );
}

function trekDir(slug: string): string {
  return path.join(process.cwd(), "public", rootFor(slug), slug);
}

function publicUrl(slug: string, ...parts: string[]): string {
  return ["", rootFor(slug), slug, ...parts].map(encodeURIComponent).join("/");
}

/** "03_namche-bazaar at dusk.jpg" → "Namche bazaar at dusk" */
function altFromFileName(file: string): string {
  const words = file
    .replace(/\.[^.]+$/, "")
    .replace(/^\d+[\s._-]*/, "")
    .replace(/[_-]+/g, " ")
    .trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : "Trek photo";
}

function readCaptions(dir: string): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(fs.readFileSync(path.join(dir, "captions.json"), "utf8"));
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function getTrekPhotos(slug: string, trekTitle: string): Photo[] {
  const dir = path.join(trekDir(slug), "gallery");
  if (!fs.existsSync(dir)) return [];
  const captions = readCaptions(dir);
  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE_FILE.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
    .map((file) => ({
      src: publicUrl(slug, "gallery", file),
      alt: typeof captions[file] === "string" ? captions[file] : `${altFromFileName(file)}, ${trekTitle}`,
    }));
}

/** Cover for any package: its own photos first, then its public/images fallback, else null. */
export function getPackageCover(pkg: { slug: string; image?: string }): string | null {
  return getTrekCover(pkg.slug) ?? findImage(pkg.image);
}

/** cover.* if present, otherwise the first gallery photo, otherwise null (illustration is used). */
export function getTrekCover(slug: string): string | null {
  const dir = trekDir(slug);
  const cover = COVER_NAMES.find((name) => fs.existsSync(path.join(dir, name)));
  if (cover) return publicUrl(slug, cover);
  const galleryDir = path.join(dir, "gallery");
  if (!fs.existsSync(galleryDir)) return null;
  const first = fs
    .readdirSync(galleryDir)
    .filter((file) => IMAGE_FILE.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))[0];
  return first ? publicUrl(slug, "gallery", first) : null;
}
