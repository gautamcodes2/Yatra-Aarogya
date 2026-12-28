import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryBand } from "@/components/EnquiryBand";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { experiences } from "@/lib/catalog";
import { findImage } from "@/lib/images";
import { packagesForExperience } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Experiences",
  description: "Trekking, cultural tours, hiking, adventure activities, pilgrimages and peak climbing in the Himalaya.",
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="What would you like to do?"
        text="Choose an experience to see every journey we offer, across Nepal, Bhutan, Tibet and India."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Experiences" }]}
        imageSrc={findImage("exp-trekking")}
        art={{ shape: "B", palette: "annapurna" }}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 py-16">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((e) => {
            const count = packagesForExperience(e.slug).length;
            return (
              <li key={e.slug}>
                <Link
                  href={`/experiences/${e.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-white text-navy hover:text-navy hover:shadow-xl"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-slate-200">
                    <Photo
                      src={findImage(e.image)}
                      art={e.art}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-1 flex-col gap-2 p-6">
                    <span className="font-display text-2xl font-extrabold group-hover:text-saffron">{e.name}</span>
                    <span className="text-[15px] text-body">{e.short}</span>
                    <span className="mt-auto pt-2 text-sm font-semibold text-saffron">
                      {count > 0 ? `${count} ${count === 1 ? "journey" : "journeys"} →` : "Enquire →"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <EnquiryBand />
      </div>
    </>
  );
}
