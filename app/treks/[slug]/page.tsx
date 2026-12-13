import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingBox } from "@/components/BookingBox";
import { Gallery } from "@/components/Gallery";
import { CheckIcon } from "@/components/Icons";
import { MountainArt } from "@/components/MountainArt";
import { getTrekCover, getTrekPhotos } from "@/lib/photos";
import {
  defaultExcludes,
  defaultIncludes,
  difficultyStyles,
  formatMetres,
  getTrek,
  treks,
} from "@/lib/treks";

export function generateStaticParams() {
  return treks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const trek = getTrek(slug);
  if (!trek) return {};
  return { title: trek.title, description: trek.summary };
}

export default async function TrekPage({ params }: PageProps<"/treks/[slug]">) {
  const { slug } = await params;
  const trek = getTrek(slug);
  if (!trek) notFound();

  const cover = getTrekCover(trek.slug);
  const photos = getTrekPhotos(trek.slug, trek.title);
  const diff = difficultyStyles[trek.difficulty];

  const facts = [
    { label: "Duration", value: `${trek.days} Days` },
    { label: "Max altitude", value: `${formatMetres(trek.maxAltitude)}, ${trek.maxAltitudeName}` },
    { label: "Difficulty", value: trek.difficulty },
    { label: "Best season", value: trek.seasonLong },
    { label: "Stay", value: trek.stay },
    { label: "Start / end", value: trek.startEnd },
  ];

  return (
    <div className="pb-18">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 pt-7">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/#treks" className="text-body hover:text-navy">
            Treks
          </Link>{" "}
          / <span>{trek.region} Region</span> / <span aria-current="page">{trek.title}</span>
        </nav>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-md bg-navy px-2.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-white uppercase">
            {trek.region} Region
          </span>
          <span className={`rounded-md px-2.5 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase ${diff.badge}`}>
            {trek.difficulty}
          </span>
          <span className="rounded-md bg-orange-50 px-2.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-orange-800 uppercase">
            {trek.tag}
          </span>
        </div>
        <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">{trek.title}</h1>
        <p className="max-w-[760px] text-lg leading-relaxed text-body">{trek.summary}</p>
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-6">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-slate-200 sm:aspect-[21/8]">
          {cover ? (
            <Image src={cover} alt={`${trek.title}`} fill sizes="(max-width: 1280px) 100vw, 1232px" className="object-cover" preload />
          ) : (
            <MountainArt shape={trek.art.shape} palette={trek.art.palette} className="absolute inset-0 size-full" />
          )}
          {photos.length > 0 && (
            <a
              href="#gallery"
              className="absolute bottom-5 left-5 rounded-lg bg-navy/90 px-3.5 py-2 text-sm font-semibold text-white hover:bg-navy"
            >
              View all {photos.length} photos
            </a>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-6">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-3 xl:grid-cols-6">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 bg-white px-5 py-4">
              <dt className="text-[11px] tracking-[0.06em] text-muted uppercase">{f.label}</dt>
              <dd className="text-[17px] font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-10 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-10">
          <section className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-bold">Trip highlights</h2>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-[15px] leading-normal text-slate-700 sm:grid-cols-2">
              {trek.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <CheckIcon size={20} className="mt-px flex-none text-saffron" />
                  {h}
                </li>
              ))}
            </ul>
            {trek.restrictedArea && (
              <p className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
                This is a restricted area. Nepal requires a licensed guide and at least two trekkers, and we arrange the
                special permit for you.
              </p>
            )}
          </section>

          <section id="gallery" className="flex scroll-mt-4 flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-bold">Photo gallery</h2>
              {photos.length > 0 && <span className="text-sm text-muted">{photos.length} photos</span>}
            </div>
            <Gallery photos={photos} title={trek.title} />
          </section>

          <section className="flex flex-col gap-3.5">
            <h2 className="font-display text-2xl font-bold">Day-by-day itinerary</h2>
            <ol className="overflow-hidden rounded-[14px] border border-line bg-white">
              {trek.itinerary.map((day, i) => (
                <li key={i} className="flex items-center gap-4 border-b border-line px-5 py-3.5 last:border-b-0">
                  <span className="w-14 flex-none text-[13px] font-bold text-saffron">DAY {i + 1}</span>
                  <span className="min-w-0 flex-1 text-[15px] leading-snug">{day.title}</span>
                  <span className="flex-none text-sm font-semibold text-body">
                    {day.altitude ? formatMetres(day.altitude) : "—"}
                  </span>
                </li>
              ))}
            </ol>
            <p className="text-[13px] text-muted">
              Altitudes are approximate: the overnight stop, or the high point on pass and summit days. Itineraries can
              be adjusted for weather and your pace.
            </p>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-white p-[22px]">
              <h3 className="text-[17px] font-bold text-green-800">What&apos;s included</h3>
              <ul className="list-disc pl-[18px] text-[15px] leading-relaxed text-slate-700">
                {defaultIncludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-white p-[22px]">
              <h3 className="text-[17px] font-bold text-red-800">Not included</h3>
              <ul className="list-disc pl-[18px] text-[15px] leading-relaxed text-slate-700">
                {defaultExcludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-6 lg:w-[340px] lg:flex-none">
          <BookingBox
            title={trek.title}
            days={trek.days}
            priceUsd={trek.priceUsd}
            originalPriceUsd={trek.originalPriceUsd}
          />
        </div>
      </div>
    </div>
  );
}
