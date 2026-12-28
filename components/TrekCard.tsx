import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CalendarIcon, GaugeIcon, MountainIcon, SunIcon } from "@/components/Icons";
import { MountainArt } from "@/components/MountainArt";
import { difficultyStyles, formatMetres, formatUsd, type Trek } from "@/lib/treks";

/** The fields a card needs, plus the cover photo found on disk (if any). */
export type CardTrek = Pick<
  Trek,
  | "slug"
  | "title"
  | "region"
  | "days"
  | "maxAltitude"
  | "difficulty"
  | "season"
  | "priceUsd"
  | "originalPriceUsd"
  | "tag"
  | "art"
> & { coverSrc: string | null };

function Fact({
  icon,
  tileClass,
  label,
  value,
}: {
  icon: React.ReactNode;
  tileClass: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <span className={`flex size-[38px] flex-none items-center justify-center rounded-[10px] ${tileClass}`}>{icon}</span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-[11px] tracking-[0.06em] text-muted uppercase">{label}</span>
        <span className="truncate text-sm font-semibold">{value}</span>
      </span>
    </div>
  );
}

export function TrekCard({ trek, priority = false }: { trek: CardTrek; priority?: boolean }) {
  const diff = difficultyStyles[trek.difficulty];
  const saving = trek.originalPriceUsd ? trek.originalPriceUsd - trek.priceUsd : 0;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-white text-navy shadow-sm transition-shadow hover:shadow-xl hover:shadow-slate-900/10">
      <div className="relative aspect-[16/10] overflow-hidden">
        {trek.coverSrc ? (
          <Image
            src={trek.coverSrc}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            preload={priority}
          />
        ) : (
          <MountainArt
            shape={trek.art.shape}
            palette={trek.art.palette}
            className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <span className="absolute top-3.5 left-3.5 rounded-md bg-navy/90 px-2.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-white uppercase">
          {trek.region} Region
        </span>
        <span className={`absolute top-3.5 right-3.5 rounded-md px-2.5 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase ${diff.badge}`}>
          {trek.difficulty}
        </span>
        {saving > 0 && (
          <span className="absolute top-12 left-3.5 rounded-md bg-saffron px-2.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-white">
            SAVE {formatUsd(saving)}
          </span>
        )}
        <span className="absolute bottom-0 left-0 rounded-tr-[10px] bg-saffron px-4 py-2.5 text-[15px] font-bold text-white">
          From {formatUsd(trek.priceUsd)}
          {trek.originalPriceUsd && (
            <s className="ml-2 text-xs font-medium text-orange-100">{formatUsd(trek.originalPriceUsd)}</s>
          )}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <h3 className="font-display text-xl leading-snug font-bold tracking-tight">
          {/* The ::after makes the whole card clickable */}
          <Link href={`/packages/${trek.slug}`} className="text-navy after:absolute after:inset-0 hover:text-navy">
            {trek.title}
          </Link>
        </h3>
        <div className="grid grid-cols-2 gap-x-3 gap-y-3.5">
          <Fact icon={<CalendarIcon />} tileClass="bg-orange-50 text-saffron" label="Duration" value={`${trek.days} Days`} />
          <Fact icon={<MountainIcon />} tileClass="bg-blue-50 text-blue-700" label="Max altitude" value={formatMetres(trek.maxAltitude)} />
          <Fact icon={<GaugeIcon />} tileClass={diff.tile} label="Difficulty" value={trek.difficulty} />
          <Fact icon={<SunIcon />} tileClass="bg-violet-50 text-violet-700" label="Best season" value={trek.season} />
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3.5">
          <span className="text-[13px] text-muted">{trek.tag}</span>
          <span
            aria-hidden="true"
            className="inline-flex min-h-11 flex-none items-center gap-1.5 rounded-lg bg-navy px-[18px] text-sm font-semibold text-white transition-colors group-hover:bg-saffron"
          >
            View trek <ArrowRightIcon size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}
