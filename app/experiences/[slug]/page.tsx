import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryBand } from "@/components/EnquiryBand";
import { PackageGrid } from "@/components/PackageGrid";
import { PageHero } from "@/components/PageHero";
import type { CardTrek } from "@/components/TrekCard";
import { TrekExplorer, TrekFilterProvider } from "@/components/TrekFinder";
import { SectionHeading } from "@/components/ui";
import { experiences, getExperience, slugify } from "@/lib/catalog";
import { findImage } from "@/lib/images";
import { packagesForExperience } from "@/lib/packages";
import { getTrekCover } from "@/lib/photos";
import { treks } from "@/lib/treks";

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperience(slug);
  if (!experience) return {};
  return { title: experience.name, description: experience.intro };
}

export default async function ExperiencePage({ params }: PageProps<"/experiences/[slug]">) {
  const { slug } = await params;
  const experience = getExperience(slug);
  if (!experience) notFound();

  const list = packagesForExperience(experience.slug);
  const isTrekking = experience.slug === "trekking";

  const cardTreks: CardTrek[] = isTrekking
    ? treks.map((t) => ({
        slug: t.slug,
        title: t.title,
        region: t.region,
        days: t.days,
        maxAltitude: t.maxAltitude,
        difficulty: t.difficulty,
        season: t.season,
        priceUsd: t.priceUsd,
        originalPriceUsd: t.originalPriceUsd,
        tag: t.tag,
        art: t.art,
        coverSrc: getTrekCover(t.slug),
      }))
    : [];

  return (
    <>
      <PageHero
        eyebrow="Experience"
        title={experience.name}
        text={experience.intro}
        imageSrc={findImage(experience.image)}
        art={experience.art}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Experiences", href: "/experiences" }, { label: experience.name }]}
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 py-14">
        <section className="flex flex-col gap-4">
          <h2 className="text-[13px] font-semibold tracking-[0.12em] text-saffron uppercase">
            {experience.name}: what we offer
          </h2>
          <ul className="flex flex-wrap gap-2.5">
            {experience.categories.map((cat) => (
              <li
                key={cat}
                id={slugify(cat)}
                className="rounded-full border border-line bg-white px-4 py-2 text-[15px] font-medium text-navy target:border-saffron target:bg-sand-light"
              >
                {cat}
              </li>
            ))}
          </ul>
        </section>

        {isTrekking ? (
          <TrekFilterProvider>
            <TrekExplorer treks={cardTreks} />
          </TrekFilterProvider>
        ) : list.length > 0 ? (
          <section className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Packages"
              title={`${experience.name} packages`}
              text={`${list.length} ready-made ${list.length === 1 ? "journey" : "journeys"}. Every one can be tailored to your dates and pace.`}
            />
            <PackageGrid packages={list} />
          </section>
        ) : null}

        <EnquiryBand
          title={list.length > 0 ? undefined : `${experience.name} trips are planned on request`}
          text={
            list.length > 0
              ? undefined
              : "Tell us which option interests you and your preferred dates, and we'll send a detailed itinerary and price."
          }
          topic={experience.name.toLowerCase()}
        />
      </div>
    </>
  );
}
