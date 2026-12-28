/**
 * Server-only helper for site-wide photos (hero, experiences, destinations…).
 *
 * Drop a photo into public/images/ using the name shown in the code, e.g.
 *   public/images/hero.jpg
 *   public/images/exp-trekking.webp
 * and it appears automatically. Until then an illustration is shown.
 *
 * Only import this from Server Components (it uses node:fs).
 */
import fs from "node:fs";
import path from "node:path";

const EXTENSIONS = ["jpg", "jpeg", "webp", "png", "avif"];

export function findImage(name: string | undefined): string | null {
  if (!name) return null;
  const dir = path.join(process.cwd(), "public", "images");
  for (const ext of EXTENSIONS) {
    const file = `${name}.${ext}`;
    if (fs.existsSync(path.join(dir, file))) return `/images/${encodeURIComponent(file)}`;
  }
  return null;
}
