import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions" };

/** ⚠️ Template text. Have your actual booking terms reviewed before publishing. */
const sections = [
  {
    title: "Bookings and deposits",
    text: "A booking is confirmed once we receive your deposit and written confirmation of the itinerary. The balance is payable before or on arrival, as stated in your quote.",
  },
  {
    title: "Cancellations by you",
    text: "Cancellation charges depend on how close to departure you cancel and on non-refundable costs such as flights and permits. The applicable charges are stated in your booking confirmation.",
  },
  {
    title: "Changes by us",
    text: "Mountain travel depends on weather, flights and local conditions. We may need to adjust itineraries for your safety, and will always offer the closest available alternative.",
  },
  {
    title: "Travel insurance",
    text: "Comprehensive travel insurance is required for all trekking, climbing and Tibet journeys, including cover for the maximum altitude and helicopter evacuation.",
  },
  {
    title: "Health and fitness",
    text: "You are responsible for ensuring you are fit for your chosen journey and for informing us of any medical conditions that may affect it.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]} />
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-14 text-[16px] leading-relaxed text-body">
        <p>These terms apply to all journeys booked with {site.name}. Please read them before confirming your booking.</p>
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
