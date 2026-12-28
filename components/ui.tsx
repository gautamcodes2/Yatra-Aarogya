import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

/** Shared button styles. */
export const btn = {
  sand: "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-sand px-6 font-semibold text-navy hover:bg-sand-dark hover:text-navy",
  outlineLight:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-white/70 px-6 font-semibold text-white hover:bg-white hover:text-navy",
  dark: "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-navy px-6 font-semibold text-white hover:bg-forest hover:text-white",
  outlineDark:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-navy px-6 font-semibold text-navy hover:bg-navy hover:text-white",
};

export function SectionHeading({
  eyebrow,
  title,
  text,
  link,
  light = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  link?: { label: string; href: string };
  light?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex max-w-[680px] flex-col gap-2">
        {eyebrow && (
          <span className={`text-[13px] font-semibold tracking-[0.12em] uppercase ${light ? "text-gold" : "text-saffron"}`}>
            {eyebrow}
          </span>
        )}
        <Tag
          className={`font-display font-extrabold tracking-tight ${
            Tag === "h1" ? "text-4xl leading-[1.08] sm:text-5xl" : "text-3xl sm:text-[2.5rem] sm:leading-tight"
          } ${light ? "text-white" : ""}`}
        >
          {title}
        </Tag>
        {text && <p className={`text-base leading-relaxed sm:text-lg ${light ? "text-white/80" : "text-body"}`}>{text}</p>}
      </div>
      {link && (
        <Link
          href={link.href}
          className={`inline-flex items-center gap-1.5 text-[15px] font-semibold ${
            light ? "text-gold hover:text-white" : "text-saffron hover:text-saffron-dark"
          }`}
        >
          {link.label} <ArrowRightIcon size={16} />
        </Link>
      )}
    </div>
  );
}

/** Horizontal, swipeable row of cards with scroll-snap. */
export function ScrollRow({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <ul
      aria-label={label}
      className="scrollbar-none -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-2"
    >
      {children}
    </ul>
  );
}

export function Breadcrumbs({ items, light = false }: { items: { label: string; href?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${light ? "text-white/70" : "text-muted"}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className={light ? "text-white/80 hover:text-white" : "text-body hover:text-navy"}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group border-b border-line last:border-b-0">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="text-xl leading-none text-saffron transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="px-5 pb-5 text-[15px] leading-relaxed text-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
