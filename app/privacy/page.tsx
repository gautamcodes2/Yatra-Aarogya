import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

/** ⚠️ Template text. Have your privacy policy reviewed before publishing. */
const sections = [
  {
    title: "What we collect",
    text: "When you send an enquiry or booking we collect the details you give us, such as your name, contact details, travel dates and, for permits, passport information.",
  },
  {
    title: "How we use it",
    text: "We use your information only to answer your enquiry, arrange your journey and obtain the permits and visas it requires.",
  },
  {
    title: "Sharing",
    text: "We share your details only with the suppliers and authorities needed to deliver your trip, such as hotels, airlines and permit offices. We never sell your data.",
  },
  {
    title: "WhatsApp and email",
    text: "Enquiries sent through WhatsApp or email are also subject to those services' own privacy policies.",
  },
  {
    title: "Your rights",
    text: "You can ask us at any time to see, correct or delete the personal information we hold about you.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-14 text-[16px] leading-relaxed text-body">
        <p>This policy explains how {site.name} handles the personal information you share with us.</p>
        {sections.map((s) => (
          <section key={s.title} className="flex flex-col gap-2">
            <h2 className="font-display text-xl font-bold text-navy">{s.title}</h2>
            <p>{s.text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
