import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { btn } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";

/** Shown at the end of listing pages, or instead of packages when none exist yet. */
export function EnquiryBand({
  title = "Can't find exactly what you're looking for?",
  text = "Tell us your dates, interests and budget, and we'll design a journey around you, free of charge.",
  topic,
}: {
  title?: string;
  text?: string;
  topic?: string;
}) {
  const message = topic
    ? `Hello ${site.name}, I'm interested in ${topic}. Could you help me plan a trip?`
    : `Hello ${site.name}, I'd like help planning a trip.`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 rounded-[22px] bg-forest p-8 text-white sm:p-10">
      <div className="flex max-w-[620px] flex-col gap-2">
        <h2 className="font-display text-[28px] leading-tight font-extrabold tracking-tight">{title}</h2>
        <p className="text-base leading-relaxed text-white/80">{text}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/contact#enquiry" className={btn.sand}>
          Send an enquiry <ArrowRightIcon size={18} />
        </Link>
        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={btn.outlineLight}>
          WhatsApp us
        </a>
      </div>
    </div>
  );
}
