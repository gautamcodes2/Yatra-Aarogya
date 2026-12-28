import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { getCountry } from "@/lib/catalog";
import { formatDuration, type Package } from "@/lib/packages";
import { formatUsd } from "@/lib/treks";

/** Card used for package grids and carousels. `coverSrc` comes from getPackageCover(). */
export function PackageCard({
  pkg,
  coverSrc,
  preload = false,
  variant = "default",
}: {
  pkg: Package;
  coverSrc: string | null;
  preload?: boolean;
  variant?: "default" | "large";
}) {
  const country = getCountry(pkg.country)?.name ?? "";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-black/10">
      <div className={`relative overflow-hidden ${variant === "large" ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Photo
          src={coverSrc}
          art={pkg.art}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          preload={preload}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3.5 left-3.5 rounded-full bg-forest/90 px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-white uppercase">
          {pkg.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-xl leading-snug font-bold">
          <Link href={`/packages/${pkg.slug}`} className="text-navy after:absolute after:inset-0 hover:text-navy">
            {pkg.title}
          </Link>
        </h3>
        <p className="text-sm text-muted">
          {formatDuration(pkg.days)} · {pkg.difficulty} · {country}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <span className="flex flex-col">
            <span className="text-xs text-muted">From</span>
            <span className="text-lg font-bold text-saffron">
              {formatUsd(pkg.priceUsd)}
              {pkg.originalPriceUsd && (
                <s className="ml-2 text-xs font-medium text-muted">{formatUsd(pkg.originalPriceUsd)}</s>
              )}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-saffron">
            View details <ArrowRightIcon size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}
