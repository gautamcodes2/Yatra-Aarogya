"use client";

import { useState } from "react";
import { ChatIcon } from "@/components/Icons";
import { site, whatsappLink } from "@/lib/site";
import { formatUsd } from "@/lib/treks";

/**
 * Booking card for the package page. There is no backend yet, so "Book" opens
 * WhatsApp with the journey, date and group size already written in.
 */
export function BookingBox({
  title,
  days,
  priceUsd,
  originalPriceUsd,
}: {
  title: string;
  days: number;
  priceUsd: number;
  originalPriceUsd?: number;
}) {
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2");

  const bookingMessage = [
    `Hello ${site.name}, I'd like to book the ${title} (${days} days).`,
    `Preferred start date: ${date || "flexible"}.`,
    `Travellers: ${travellers}.`,
  ].join("\n");
  const questionMessage = `Hello ${site.name}, I have a question about the ${title}.`;

  return (
    <aside
      aria-label="Book this journey"
      className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-xl shadow-slate-900/5"
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-sm text-muted">From</span>
        <span className="flex items-baseline gap-2">
          <span className="font-display text-4xl font-extrabold text-saffron">{formatUsd(priceUsd)}</span>
          {originalPriceUsd && <s className="text-base text-muted">{formatUsd(originalPriceUsd)}</s>}
        </span>
        <span className="text-sm text-muted">per person</span>
      </div>
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-slate-700">
        Preferred start date
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-[15px] font-normal text-navy"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-slate-700">
        Travellers
        <select
          value={travellers}
          onChange={(e) => setTravellers(e.target.value)}
          className="min-h-11 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-[15px] font-normal text-navy"
        >
          <option value="1">1 traveller</option>
          <option value="2">2 travellers</option>
          <option value="3">3 travellers</option>
          <option value="4">4 travellers</option>
          <option value="5–8">5–8 travellers</option>
          <option value="9+">9 or more</option>
        </select>
      </label>
      <a
        href={whatsappLink(bookingMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[10px] bg-saffron text-base font-semibold text-white hover:bg-saffron-dark"
      >
        <ChatIcon size={20} />
        Book on WhatsApp
      </a>
      <a
        href={whatsappLink(questionMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[50px] items-center justify-center rounded-[10px] border border-navy bg-white text-base font-semibold text-navy hover:bg-navy hover:text-white"
      >
        Ask a question
      </a>
      <p className="border-t border-line pt-3.5 text-[13px] leading-normal text-muted">
        No payment now. We reply on WhatsApp to confirm dates, group size and the final price.
      </p>
    </aside>
  );
}
