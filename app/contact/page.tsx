import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ChatIcon } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { FaqList, SectionHeading } from "@/components/ui";
import { countries, experiences } from "@/lib/catalog";
import { generalFaqs } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Plan your journey with ${site.name}. Send an enquiry or chat with us on WhatsApp.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Plan your journey"
        text="Tell us where you'd like to go and what you'd like to do. A member of our team will reply with ideas and a free quote."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.5fr_1fr]">
        <section id="enquiry" className="flex flex-col gap-5">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Send an enquiry</h2>
          <EnquiryForm
            destinations={countries.map((c) => c.name)}
            experiences={experiences.filter((e) => e.slug !== "international").map((e) => e.name)}
          />
        </section>

        <aside className="flex flex-col gap-6">
          <section id="info" className="flex flex-col gap-4 rounded-[20px] bg-forest p-7 text-white">
            <h2 className="font-display text-xl font-bold">Contact information</h2>
            <dl className="flex flex-col gap-3 text-[15px]">
              {site.phone && (
                <div>
                  <dt className="text-xs tracking-[0.1em] text-gold uppercase">Phone</dt>
                  <dd>
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-white hover:text-gold">
                      {site.phone}
                    </a>
                  </dd>
                </div>
              )}
              {site.email && (
                <div>
                  <dt className="text-xs tracking-[0.1em] text-gold uppercase">Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`} className="text-white hover:text-gold">
                      {site.email}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs tracking-[0.1em] text-gold uppercase">Office hours</dt>
                <dd>{site.officeHours}</dd>
              </div>
            </dl>
            <a
              href={whatsappLink(`Hello ${site.name}, I'd like help planning a journey.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-sand font-semibold text-navy hover:bg-sand-dark hover:text-navy"
            >
              <ChatIcon size={20} /> Chat on WhatsApp
            </a>
          </section>

          <section id="location" className="flex flex-col gap-3 rounded-[20px] border border-line bg-white p-7">
            <h2 className="font-display text-xl font-bold">Office location</h2>
            <p className="text-[15px] text-body">{site.address}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.address}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold"
            >
              Open in Google Maps →
            </a>
          </section>
        </aside>

        <section id="faqs" className="flex flex-col gap-6 lg:col-span-2">
          <SectionHeading eyebrow="FAQs" title="Frequently asked questions" />
          <FaqList faqs={generalFaqs} />
        </section>
      </div>
    </>
  );
}
