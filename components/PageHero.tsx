import { Photo } from "@/components/Photo";
import { Breadcrumbs } from "@/components/ui";
import type { Art } from "@/lib/catalog";

/** Dark banner used at the top of listing and content pages. */
export function PageHero({
  eyebrow,
  title,
  text,
  imageSrc,
  art,
  breadcrumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  imageSrc?: string | null;
  art?: Art;
  breadcrumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-forest text-white">
      {art && (
        <>
          <Photo src={imageSrc ?? null} art={art} sizes="100vw" preload className="opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/85 to-forest/30" />
        </>
      )}
      <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-6 pt-10 pb-14 sm:pt-12 sm:pb-18">
        {breadcrumbs && <Breadcrumbs light items={breadcrumbs} />}
        {eyebrow && <span className="text-[13px] font-semibold tracking-[0.14em] text-gold uppercase">{eyebrow}</span>}
        <h1 className="max-w-3xl font-display text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {text && <p className="max-w-2xl text-lg leading-relaxed text-white/80">{text}</p>}
        {children}
      </div>
    </section>
  );
}
