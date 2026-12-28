import type { Metadata } from "next";
import { EnquiryBand } from "@/components/EnquiryBand";
import { CheckIcon } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/ui";
import { aboutSections, partners, team, whyTravelWithUs } from "@/lib/content";
import { findImage } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `The story, mission and team behind ${site.name}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Local people, sharing the Himalayas we call home"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        imageSrc={findImage("why-us")}
        art={{ shape: "B", palette: "annapurna" }}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-6 py-16">
        <section id="story" className="grid items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <SectionHeading eyebrow="Our Story" title="How we started" text={aboutSections.story} />
            <div id="overview" className="flex flex-col gap-2">
              <h3 className="font-display text-xl font-bold">Company overview</h3>
              <p className="text-[16px] leading-relaxed text-body">{aboutSections.overview}</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-slate-200">
            <Photo src={findImage("reviews-group")} art={{ shape: "A", palette: "sunrise" }} sizes="(max-width: 1024px) 100vw, 600px" />
          </div>
        </section>

        <section id="mission" className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-[18px] bg-forest p-8 text-white">
            <span className="text-[13px] font-semibold tracking-[0.12em] text-gold uppercase">Our Mission</span>
            <p className="text-xl leading-relaxed">{aboutSections.mission}</p>
          </div>
          <div className="flex flex-col gap-2 rounded-[18px] bg-sand-light p-8">
            <span className="text-[13px] font-semibold tracking-[0.12em] text-saffron uppercase">Our Vision</span>
            <p className="text-xl leading-relaxed">{aboutSections.vision}</p>
          </div>
        </section>

        <section id="team" className="flex flex-col gap-8">
          <SectionHeading eyebrow="Our Team" title="The people behind your journey" />
          <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={i} className="flex flex-col gap-3">
                <span className="relative block aspect-square overflow-hidden rounded-[18px] bg-slate-200">
                  <Photo src={findImage(`team-${i + 1}`)} art={{ shape: "D", palette: "langtang" }} sizes="(max-width: 1024px) 50vw, 300px" />
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold">{m.name}</span>
                  <span className="text-sm text-muted">{m.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="why" className="flex flex-col gap-8">
          <SectionHeading eyebrow="Why Choose Us" title="What makes us different" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyTravelWithUs.map((w) => (
              <li key={w.title} className="flex flex-col gap-2 rounded-[16px] border border-line bg-white p-6">
                <span className="flex size-9 items-center justify-center rounded-full bg-forest text-gold">
                  <CheckIcon size={18} />
                </span>
                <h3 className="font-semibold">{w.title}</h3>
                <p className="text-[15px] leading-relaxed text-body">{w.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="responsible" className="grid gap-8 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Responsible Tourism"
            title="Travel that gives back"
            text="Tourism is a lifeline for Himalayan communities. We make sure it stays a fair and sustainable one."
          />
          <ul className="flex flex-col gap-3">
            {aboutSections.responsible.map((r) => (
              <li key={r} className="flex gap-3 text-[16px] text-navy">
                <CheckIcon size={20} className="mt-0.5 flex-none text-saffron" />
                {r}
              </li>
            ))}
          </ul>
        </section>

        <section id="partners" className="flex flex-col gap-5">
          <SectionHeading eyebrow="Our Partners" title="Associations & partners" />
          {partners.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
              {partners.map((p) => (
                <li key={p} className="rounded-full border border-line bg-white px-5 py-2.5 text-[15px] font-medium">
                  {p}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-body">Details of our registrations and partner organisations are available on request.</p>
          )}
        </section>

        <EnquiryBand title="Ready to travel with us?" />
      </div>
    </>
  );
}
