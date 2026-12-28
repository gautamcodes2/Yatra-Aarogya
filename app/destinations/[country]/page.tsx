import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryBand } from "@/components/EnquiryBand";
import { PackageGrid } from "@/components/PackageGrid";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { countries, experiences, getCountry, slugify } from "@/lib/catalog";
import { findImage } from "@/lib/images";
import { packagesForCountry } from "@/lib/packages";

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[country]">): Promise<Metadata> {
  const { country: slug } = await params;
  const country = getCountry(slug);
  if (!country) return {};
  return { title: `${country.name} Tours & Treks`, description: country.tagline };
}

export default async function CountryPage({ params }: PageProps<"/destinations/[country]">) {
  const { country: slug } = await params;
  const country = getCountry(slug);
  if (!country) notFound();

  const list = packagesForCountry(country.slug);
  const experienceLinks = experiences.filter(
    (e) => e.slug !== "international" && list.some((p) => p.experiences.includes(e.slug)),
  );

  return (
    <>
      <PageHero
        eyebrow="Destination"
        title={country.name}
        text={country.tagline}
        imageSrc={findImage(country.image)}
        art={country.art}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Destinations", href: "/destinations" }, { label: country.name }]}
      >
        {experienceLinks.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-2">
            {experienceLinks.map((e) => (
              <li key={e.slug}>
                <Link
                  href={`/experiences/${e.slug}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-white/30 bg-white/10 px-4 text-sm text-white hover:bg-white hover:text-navy"
                >
                  {e.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </PageHero>

      <div className="mx-auto max-w-7xl px-6 pt-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line lg:grid-cols-4">
          {country.facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 bg-white px-5 py-4">
              <dt className="text-[11px] tracking-[0.06em] text-muted uppercase">{f.label}</dt>
              <dd className="text-[15px] font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-14">
        <section className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow={`About ${country.name}`} title={`Discover ${country.name}`} text={country.intro} />
          <ul className="grid gap-4 sm:grid-cols-2">
            {country.places.map((p) => (
              <li
                key={p.name}
                id={slugify(p.name)}
                className="flex flex-col gap-1.5 rounded-[14px] border border-line bg-white p-5"
              >
                <h3 className="font-display text-lg font-bold">{p.name}</h3>
                <p className="text-[15px] leading-relaxed text-body">{p.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Packages"
            title={`Journeys in ${country.name}`}
            text={list.length > 0 ? `${list.length} ready-made ${list.length === 1 ? "journey" : "journeys"}, all fully customisable.` : undefined}
          />
          {list.length > 0 ? (
            <PackageGrid packages={list} />
          ) : (
            <p className="text-body">New {country.name} packages are coming soon. Ask us for a tailor-made itinerary.</p>
          )}
        </section>

        <EnquiryBand topic={`travelling in ${country.name}`} />
      </div>
    </>
  );
}
