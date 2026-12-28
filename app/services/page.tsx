import type { Metadata } from "next";
import { EnquiryBand } from "@/components/EnquiryBand";
import { PageHero } from "@/components/PageHero";
import { services } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Travel Services",
  description: "Flights, hotels, transport, permits, helicopter charters and custom holiday planning in Nepal and beyond.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Travel Services"
        title="Everything you need, arranged locally"
        text="Book just a flight or a hotel, or let us handle every detail of your trip."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Travel Services" }]}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 py-14">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug} id={s.slug} className="flex flex-col gap-3 rounded-[16px] border border-line bg-white p-6 target:border-saffron target:ring-2 target:ring-sand">
              <h2 className="font-display text-xl font-bold">{s.name}</h2>
              <p className="flex-1 text-[15px] leading-relaxed text-body">{s.description}</p>
              <a
                href={whatsappLink(`Hello ${site.name}, I'd like help with: ${s.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold"
              >
                Request this service →
              </a>
            </li>
          ))}
        </ul>
        <EnquiryBand title="Need several services together?" text="Send us your plans and we'll put together a single quote covering flights, hotels, transport and permits." />
      </div>
    </>
  );
}
