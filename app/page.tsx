import { CheckIcon } from "@/components/Icons";
import type { CardTrek } from "@/components/TrekCard";
import { HeroSearch, TrekExplorer, TrekFilterProvider } from "@/components/TrekFinder";
import { getTrekCover } from "@/lib/photos";
import { site, whatsappLink } from "@/lib/site";
import { difficulties, difficultyStyles, treks } from "@/lib/treks";

const trustPoints = [
  "Permits & TIMS handled",
  "Small groups or private",
  "Flexible start dates",
  "Altitude-trained guides",
];

const difficultyExamples: Record<string, string> = {
  Easy: "Ghorepani Poon Hill",
  Moderate: "Annapurna Base Camp, Langtang, Mardi Himal",
  Challenging: "Manaslu Circuit, Gokyo Lakes",
  Strenuous: "Everest Base Camp, Three Passes",
};

function HeroMountains() {
  return (
    <svg
      viewBox="0 0 1440 600"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 size-full"
      aria-hidden="true"
    >
      <polygon
        points="0,330 120,280 210,300 330,190 420,250 520,215 640,120 720,180 790,150 900,240 1010,200 1120,120 1210,190 1300,170 1440,230 1440,600 0,600"
        fill="#1D2E47"
      />
      <path
        d="M602,150 L640,120 L682,152 L664,146 L648,158 L632,145 L616,154 Z M1079,150 L1120,120 L1165,155 L1148,149 L1132,160 L1116,148 L1098,157 Z M303,215 L330,190 L367,215 L352,211 L338,220 L322,210 Z"
        fill="#DCE4EE"
      />
      <polygon
        points="0,430 160,370 300,410 470,340 600,400 760,330 900,390 1060,350 1200,400 1320,360 1440,390 1440,600 0,600"
        fill="#16253A"
      />
      <polygon points="0,530 200,490 420,525 640,485 860,520 1080,480 1300,515 1440,495 1440,600 0,600" fill="#0C1626" />
    </svg>
  );
}

export default function HomePage() {
  const cardTreks: CardTrek[] = treks.map((t) => ({
    slug: t.slug,
    title: t.title,
    region: t.region,
    days: t.days,
    maxAltitude: t.maxAltitude,
    difficulty: t.difficulty,
    season: t.season,
    priceUsd: t.priceUsd,
    originalPriceUsd: t.originalPriceUsd,
    tag: t.tag,
    art: t.art,
    coverSrc: getTrekCover(t.slug),
  }));

  return (
    <TrekFilterProvider>
      <section className="relative overflow-hidden bg-navy text-white">
        <HeroMountains />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-5 px-6 pt-20 pb-16 sm:pt-24 sm:pb-18">
          <span className="self-start rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[13px] font-medium tracking-[0.04em]">
            GOVERNMENT-LICENSED GUIDES · NEPAL
          </span>
          <h1 className="max-w-[760px] font-display text-4xl leading-[1.06] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Walk the Himalaya with guides who call it home
          </h1>
          <p className="max-w-[560px] text-lg leading-relaxed text-slate-300">
            Teahouse treks to Everest, Annapurna, Langtang and beyond. Permits, porters and stays are handled, so you
            can just walk.
          </p>
          <HeroSearch />
          <ul className="mt-2 flex flex-wrap gap-x-7 gap-y-2.5 text-sm text-slate-300">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckIcon className="text-amber-500" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <main id="treks" className="mx-auto max-w-7xl scroll-mt-4 px-6 pt-18 pb-10">
        <TrekExplorer treks={cardTreks} />
      </main>

      <section id="guide" className="mx-auto flex max-w-7xl scroll-mt-4 flex-col gap-6 px-6 pt-10 pb-18">
        <div className="flex max-w-[640px] flex-col gap-2">
          <span className="text-[13px] font-semibold tracking-[0.08em] text-saffron">DIFFICULTY GUIDE</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Which trek is right for you?</h2>
          <p className="text-base leading-relaxed text-body">
            If you can walk 5–6 hours a day comfortably, most classic routes are within reach. Altitude, not distance,
            is what makes a trek hard.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {difficulties.map((d) => (
            <li key={d} className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-white p-[22px]">
              <span
                className={`self-start rounded-md px-2.5 py-1 text-xs font-bold tracking-[0.06em] uppercase ${difficultyStyles[d].badge}`}
              >
                {d}
              </span>
              <p className="text-[15px] leading-normal text-slate-700">{difficultyStyles[d].description}</p>
              <p className="text-[13px] text-muted">e.g. {difficultyExamples[d]}</p>
            </li>
          ))}
        </ul>

        <div
          id="contact"
          className="mt-6 flex scroll-mt-4 flex-wrap items-center justify-between gap-6 rounded-[18px] bg-navy p-8 text-white sm:p-10"
        >
          <div className="flex max-w-[620px] flex-col gap-2">
            <h2 className="font-display text-[28px] font-extrabold tracking-tight">Not sure where to start?</h2>
            <p className="text-base leading-relaxed text-slate-300">
              Tell us your dates and fitness level and a guide will suggest a route, free of charge.
            </p>
          </div>
          <a
            href={whatsappLink(`Hello ${site.name}, I'm not sure which trek to choose. Can a guide help me?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-[10px] bg-saffron px-6 font-semibold text-white hover:bg-saffron-dark hover:text-white"
          >
            Talk to a guide on WhatsApp
          </a>
        </div>
      </section>
    </TrekFilterProvider>
  );
}
