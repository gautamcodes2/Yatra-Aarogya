"use client";

import { useId, useState } from "react";
import { ChatIcon } from "@/components/Icons";
import { site, whatsappLink } from "@/lib/site";

/**
 * "Plan Your Journey" form. There is no backend yet, so submitting opens
 * WhatsApp (or email, if set) with all the answers written into the message.
 */
export function EnquiryForm({ destinations, experiences }: { destinations: string[]; experiences: string[] }) {
  const id = useId();
  const [form, setForm] = useState({
    name: "",
    email: "",
    destination: "Not sure yet",
    experience: "Not sure yet",
    dates: "",
    travellers: "2",
    message: "",
  });
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const body = [
    `Hello ${site.name}, I'd like help planning a journey.`,
    `Name: ${form.name || "-"}`,
    `Email: ${form.email || "-"}`,
    `Destination: ${form.destination}`,
    `Experience: ${form.experience}`,
    `Travel dates: ${form.dates || "flexible"}`,
    `Travellers: ${form.travellers}`,
    form.message && `Message: ${form.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const field = "flex flex-col gap-1.5 text-[13px] font-semibold text-slate-700";
  const input =
    "min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-[15px] font-normal text-navy focus:border-forest focus:outline-2 focus:outline-sand";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.open(whatsappLink(body), "_blank", "noopener,noreferrer");
      }}
      className="grid gap-4 rounded-[20px] border border-line bg-white p-6 shadow-xl shadow-black/5 sm:grid-cols-2 sm:p-8"
    >
      <label className={field} htmlFor={`${id}-name`}>
        Your name
        <input id={`${id}-name`} required value={form.name} onChange={set("name")} className={input} autoComplete="name" />
      </label>
      <label className={field} htmlFor={`${id}-email`}>
        Email
        <input
          id={`${id}-email`}
          type="email"
          value={form.email}
          onChange={set("email")}
          className={input}
          autoComplete="email"
        />
      </label>
      <label className={field} htmlFor={`${id}-dest`}>
        Destination
        <select id={`${id}-dest`} value={form.destination} onChange={set("destination")} className={`${input} cursor-pointer`}>
          <option>Not sure yet</option>
          {destinations.map((d) => (
            <option key={d}>{d}</option>
          ))}
          <option>More than one country</option>
        </select>
      </label>
      <label className={field} htmlFor={`${id}-exp`}>
        Experience
        <select id={`${id}-exp`} value={form.experience} onChange={set("experience")} className={`${input} cursor-pointer`}>
          <option>Not sure yet</option>
          {experiences.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label className={field} htmlFor={`${id}-dates`}>
        Travel dates
        <input
          id={`${id}-dates`}
          value={form.dates}
          onChange={set("dates")}
          placeholder="e.g. mid-October, 2 weeks"
          className={input}
        />
      </label>
      <label className={field} htmlFor={`${id}-trav`}>
        Travellers
        <select id={`${id}-trav`} value={form.travellers} onChange={set("travellers")} className={`${input} cursor-pointer`}>
          <option value="1">1 traveller</option>
          <option value="2">2 travellers</option>
          <option value="3-4">3–4 travellers</option>
          <option value="5-8">5–8 travellers</option>
          <option value="9+">9 or more</option>
        </select>
      </label>
      <label className={`${field} sm:col-span-2`} htmlFor={`${id}-msg`}>
        Tell us about your trip
        <textarea
          id={`${id}-msg`}
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="Interests, fitness level, budget, hotel preferences…"
          className={`${input} py-2.5`}
        />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-navy px-6 font-semibold text-white hover:bg-forest"
        >
          <ChatIcon size={20} /> Send via WhatsApp
        </button>
        {site.email && (
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Trip enquiry")}&body=${encodeURIComponent(body)}`}
            className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-navy px-6 font-semibold text-navy hover:bg-navy hover:text-white"
          >
            Send by email
          </a>
        )}
        <span className="text-[13px] text-muted">We usually reply within a few hours.</span>
      </div>
    </form>
  );
}
