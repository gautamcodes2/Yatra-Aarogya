import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryBand } from "@/components/EnquiryBand";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { countries } from "@/lib/catalog";
import { findImage } from "@/lib/images";
import { packagesForCountry } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Travel to Nepal, Bhutan, Tibet and India with a local Himalayan team.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Four countries, one Himalayan team"
        text="Choose where you'd like to go. Every destination has treks, tours and journeys we can tailor to you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
        imageSrc={findImage("hero")}
        art={{ shape: "A", palette: "khumbu" }}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 py-16">
        <ul className="grid gap-6 md:grid-cols-2">
          {countries.map((c) => {
            const count = packagesForCountry(c.slug).length;
            return (
              <li key={c.slug}>
                <Link
                  href={`/destinations/${c.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-white text-navy hover:text-navy hover:shadow-xl"
                >
                  <span className="relative block aspect-[16/9] overflow-hidden bg-slate-200">
                    <Photo
                      src={findImage(c.image)}
                      art={c.art}
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-col gap-2 p-6">
                    <span className="font-display text-2xl font-extrabold group-hover:text-saffron">{c.name}</span>
                    <span className="text-[15px] leading-relaxed text-body">{c.tagline}</span>
                    <span className="text-sm text-muted">
                      {c.places.map((p) => p.name).join(" · ")}
                    </span>
                    <span className="pt-1 text-sm font-semibold text-saffron">
                      {count} {count === 1 ? "journey" : "journeys"} →
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <EnquiryBand title="Planning a multi-country trip?" text="Combine Nepal with Bhutan, Tibet or India. We handle the visas, permits and connections." />
      </div>
    </>
  );
}
