"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { TrekCard, type CardTrek } from "@/components/TrekCard";
import { difficulties, regions, type Difficulty, type Region } from "@/lib/treks";

type DurationFilter = "any" | "short" | "medium" | "long";
type SortKey = "popular" | "price" | "duration" | "altitude";

type Filters = {
  region: Region | "all";
  difficulty: Difficulty | "any";
  duration: DurationFilter;
  sort: SortKey;
};

const initialFilters: Filters = { region: "all", difficulty: "any", duration: "any", sort: "popular" };

const durations: { value: DurationFilter; label: string; test: (days: number) => boolean }[] = [
  { value: "any", label: "Any length", test: () => true },
  { value: "short", label: "Up to 7 days", test: (d) => d <= 7 },
  { value: "medium", label: "8–14 days", test: (d) => d >= 8 && d <= 14 },
  { value: "long", label: "15+ days", test: (d) => d >= 15 },
];

const FilterContext = createContext<{
  filters: Filters;
  update: (patch: Partial<Filters>) => void;
} | null>(null);

function useFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilters must be used inside <TrekFilterProvider>");
  return ctx;
}

export function TrekFilterProvider({ children }: { children: React.ReactNode }) {
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const value = useMemo(
    () => ({ filters, update: (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch })) }),
    [filters],
  );
  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

const fieldLabel =
  "flex flex-1 basis-40 flex-col gap-1 px-2.5 py-1.5 text-xs font-semibold tracking-[0.05em] text-body uppercase";
const fieldSelect =
  "cursor-pointer border-0 bg-transparent py-1 text-base font-medium tracking-normal text-navy normal-case outline-offset-4";

/** The white search bar in the hero. Changes apply to the listing below immediately. */
export function HeroSearch() {
  const { filters, update } = useFilters();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        document.getElementById("treks")?.scrollIntoView({ behavior: "smooth" });
      }}
      className="mt-4 flex max-w-[920px] flex-wrap items-end gap-3 rounded-[14px] bg-white p-3 text-navy shadow-2xl shadow-black/30"
    >
      <label className={fieldLabel}>
        Region
        <select
          className={fieldSelect}
          value={filters.region}
          onChange={(e) => update({ region: e.target.value as Filters["region"] })}
        >
          <option value="all">All regions</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>
      <label className={`${fieldLabel} sm:border-l sm:border-line`}>
        Duration
        <select
          className={fieldSelect}
          value={filters.duration}
          onChange={(e) => update({ duration: e.target.value as DurationFilter })}
        >
          {durations.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </label>
      <label className={`${fieldLabel} sm:border-l sm:border-line`}>
        Difficulty
        <select
          className={fieldSelect}
          value={filters.difficulty}
          onChange={(e) => update({ difficulty: e.target.value as Filters["difficulty"] })}
        >
          <option value="any">Any level</option>
          {difficulties.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="min-h-13 flex-none cursor-pointer rounded-[10px] bg-saffron px-7 text-base font-semibold text-white hover:bg-saffron-dark max-sm:w-full"
      >
        Find treks
      </button>
    </form>
  );
}

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-10 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors ${
        selected
          ? "border-navy bg-navy text-white"
          : "border-slate-300 bg-white text-slate-700 hover:border-navy hover:text-navy"
      }`}
    >
      {children}
    </button>
  );
}

/** Filter chips, sort menu and the grid of trek cards. */
export function TrekExplorer({ treks }: { treks: CardTrek[] }) {
  const { filters, update } = useFilters();

  const visible = useMemo(() => {
    const duration = durations.find((d) => d.value === filters.duration) ?? durations[0];
    const list = treks.filter(
      (t) =>
        (filters.region === "all" || t.region === filters.region) &&
        (filters.difficulty === "any" || t.difficulty === filters.difficulty) &&
        duration.test(t.days),
    );
    const sorters: Record<SortKey, ((a: CardTrek, b: CardTrek) => number) | null> = {
      popular: null,
      price: (a, b) => a.priceUsd - b.priceUsd,
      duration: (a, b) => a.days - b.days,
      altitude: (a, b) => a.maxAltitude - b.maxAltitude,
    };
    const sorter = sorters[filters.sort];
    return sorter ? [...list].sort(sorter) : list;
  }, [treks, filters]);

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-semibold tracking-[0.08em] text-saffron">TREKKING PACKAGES</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Popular treks in Nepal</h2>
        </div>
        <label className="flex items-center gap-2.5 text-sm text-body">
          Sort by
          <select
            value={filters.sort}
            onChange={(e) => update({ sort: e.target.value as SortKey })}
            className="min-h-11 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm text-navy"
          >
            <option value="popular">Most popular</option>
            <option value="price">Price: low to high</option>
            <option value="duration">Duration: shortest</option>
            <option value="altitude">Altitude: lowest</option>
          </select>
        </label>
      </div>

      <div className="flex flex-col gap-3.5 rounded-[14px] border border-line bg-white p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-[13px] font-semibold text-body sm:w-[90px]">Region</span>
          <Chip selected={filters.region === "all"} onClick={() => update({ region: "all" })}>
            All regions
          </Chip>
          {regions.map((r) => (
            <Chip key={r} selected={filters.region === r} onClick={() => update({ region: r })}>
              {r}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-[13px] font-semibold text-body sm:w-[90px]">Difficulty</span>
          <Chip selected={filters.difficulty === "any"} onClick={() => update({ difficulty: "any" })}>
            Any level
          </Chip>
          {difficulties.map((d) => (
            <Chip key={d} selected={filters.difficulty === d} onClick={() => update({ difficulty: d })}>
              {d}
            </Chip>
          ))}
        </div>
      </div>

      <p className="text-[15px] text-body" aria-live="polite">
        Showing <strong className="text-navy">{visible.length}</strong> {visible.length === 1 ? "trek" : "treks"}
        {filters.duration !== "any" && (
          <> · {durations.find((d) => d.value === filters.duration)?.label.toLowerCase()}</>
        )}
      </p>

      {visible.length > 0 ? (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((trek, i) => (
            <li key={trek.slug}>
              <TrekCard trek={trek} priority={i < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-[14px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="text-lg font-semibold">No treks match those filters</p>
          <button
            type="button"
            onClick={() => update(initialFilters)}
            className="min-h-11 cursor-pointer rounded-lg border border-navy bg-white px-5 font-semibold text-navy hover:bg-navy hover:text-white"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
