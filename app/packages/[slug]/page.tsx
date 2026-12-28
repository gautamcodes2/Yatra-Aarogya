import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingBox } from "@/components/BookingBox";
import { Gallery } from "@/components/Gallery";
import { CheckIcon } from "@/components/Icons";
import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { Breadcrumbs, FaqList } from "@/components/ui";
import { getCountry, getExperience } from "@/lib/catalog";
import { formatDuration, getPackage, packages } from "@/lib/packages";
import { getPackageCover, getTrekPhotos } from "@/lib/photos";
import { difficultyStyles, formatMetres } from "@/lib/treks";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) return {};
  return { title: pkg.title, description: pkg.summary };
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const country = getCountry(pkg.country);
  const experience = getExperience(pkg.experiences[0]);
  const cover = getPackageCover(pkg);
  const photos = getTrekPhotos(pkg.slug, pkg.title);
  const diff = difficultyStyles[pkg.difficulty];
  const hasAltitudes = pkg.itinerary.some((d) => d.altitude);

  const facts = [
    { label: "Duration", value: formatDuration(pkg.days) },
    pkg.maxAltitude
      ? { label: "Max altitude", value: `${formatMetres(pkg.maxAltitude)}${pkg.maxAltitudeName ? `, ${pkg.maxAltitudeName}` : ""}` }
      : { label: "Destination", value: pkg.region },
    { label: "Difficulty", value: pkg.difficulty },
    { label: "Best season", value: pkg.seasonLong },
    { label: "Stay", value: pkg.stay },
    { label: "Start / end", value: pkg.startEnd },
  ];

  const related = packages
    .filter((p) => p.slug !== pkg.slug && (p.country === pkg.country || p.experiences.some((e) => pkg.experiences.includes(e))))
    .sort((a, b) => Number(b.experiences[0] === pkg.experiences[0]) - Number(a.experiences[0] === pkg.experiences[0]))
    .slice(0, 3);

  return (
    <div className="pb-18">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 pt-7">
        <Breadcrumbs
          items={[
            { label: "Destinations", href: "/destinations" },
            { label: country?.name ?? "", href: `/destinations/${pkg.country}` },
            ...(experience ? [{ label: experience.name, href: `/experiences/${experience.slug}` }] : []),
            { label: pkg.title },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          <span className="rounded-md bg-forest px-2.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-white uppercase">
            {pkg.region}
          </span>
          <span className={`rounded-md px-2.5 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase ${diff.badge}`}>
            {pkg.difficulty}
          </span>
          <span className="rounded-md bg-sand-light px-2.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-saffron-dark uppercase">
            {pkg.tag}
          </span>
        </div>
        <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">{pkg.title}</h1>
        <p className="max-w-[760px] text-lg leading-relaxed text-body">{pkg.summary}</p>
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-6">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-slate-200 sm:aspect-[21/8]">
          <Photo src={cover} art={pkg.art} alt={pkg.title} sizes="(max-width: 1280px) 100vw, 1232px" preload />
          {photos.length > 0 && (
            <a
              href="#gallery"
              className="absolute bottom-5 left-5 rounded-lg bg-forest/90 px-3.5 py-2 text-sm font-semibold text-white hover:bg-forest hover:text-white"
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
              <dd className="text-[16px] font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-10 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-10">
          <section className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-bold">Trip highlights</h2>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-[15px] leading-normal text-slate-700 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <CheckIcon size={20} className="mt-px flex-none text-saffron" />
                  {h}
                </li>
              ))}
            </ul>
            {pkg.restrictedArea && (
              <p className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
                This journey enters a restricted area that requires special permits and a licensed guide. We arrange
                all permits for you; please send passport details at least 4 weeks before departure.
              </p>
            )}
          </section>

          {photos.length > 0 && (
            <section id="gallery" className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl font-bold">Photo gallery</h2>
                <span className="text-sm text-muted">{photos.length} photos</span>
              </div>
              <Gallery photos={photos} title={pkg.title} />
            </section>
          )}

          <section className="flex flex-col gap-3.5">
            <h2 className="font-display text-2xl font-bold">
              {pkg.days === 1 ? "Itinerary" : "Day-by-day itinerary"}
            </h2>
            <ol className="overflow-hidden rounded-[14px] border border-line bg-white">
              {pkg.itinerary.map((day, i) => (
                <li key={i} className="flex items-center gap-4 border-b border-line px-5 py-3.5 last:border-b-0">
                  <span className="w-14 flex-none text-[13px] font-bold text-saffron">DAY {i + 1}</span>
                  <span className="min-w-0 flex-1 text-[15px] leading-snug">{day.title}</span>
                  {hasAltitudes && (
                    <span className="flex-none text-sm font-semibold text-body">
                      {day.altitude ? formatMetres(day.altitude) : "—"}
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <p className="text-[13px] text-muted">
              {hasAltitudes && "Altitudes are approximate: the overnight stop, or the high point on pass days. "}
              Itineraries can be adjusted for weather, flights and your pace.
            </p>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-white p-[22px]">
              <h3 className="text-[17px] font-bold text-green-800">What&apos;s included</h3>
              <ul className="list-disc pl-[18px] text-[15px] leading-relaxed text-slate-700">
                {pkg.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-white p-[22px]">
              <h3 className="text-[17px] font-bold text-red-800">Not included</h3>
              <ul className="list-disc pl-[18px] text-[15px] leading-relaxed text-slate-700">
                {pkg.excludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="flex flex-col gap-3.5">
            <h2 className="font-display text-2xl font-bold">Frequently asked questions</h2>
            <FaqList faqs={pkg.faqs} />
            <p className="text-sm text-body">
              More questions? See our <Link href="/contact#faqs">general FAQs</Link> or send us a message.
            </p>
          </section>
        </div>

        <div className="lg:sticky lg:top-24 lg:w-[340px] lg:flex-none">
          <BookingBox title={pkg.title} days={pkg.days} priceUsd={pkg.priceUsd} originalPriceUsd={pkg.originalPriceUsd} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pt-16">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">You may also like</h2>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <PackageCard pkg={p} coverSrc={getPackageCover(p)} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
