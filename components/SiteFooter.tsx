import Link from "next/link";
import { LogoMark } from "@/components/Icons";
import { footerColumns } from "@/lib/navigation";
import { site, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="bg-forest-dark text-white/80">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 md:grid-cols-3 lg:grid-cols-6">
        <div className="col-span-2 flex flex-col gap-3 md:col-span-3 lg:col-span-2">
          <Link href="/" className="flex items-center gap-2.5 text-white hover:text-white">
            <LogoMark />
            <span className="font-display text-xl font-extrabold">{site.name}</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed">{site.tagline}</p>
          <ul className="flex flex-col gap-1.5 text-sm">
            <li>{site.address}</li>
            {site.phone && (
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-white/80 hover:text-white">
                  {site.phone}
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="text-white/80 hover:text-white">
                  {site.email}
                </a>
              </li>
            )}
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white">
                Chat on WhatsApp
              </a>
            </li>
          </ul>
          {site.social.length > 0 && (
            <ul className="flex flex-wrap gap-4 text-sm">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {footerColumns.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <h2 className="text-[13px] font-semibold tracking-[0.12em] text-gold uppercase">{col.title}</h2>
            <ul className="flex flex-col gap-2 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/80 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-6 py-5 text-[13px] text-white/60">
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          {site.licenseNo && <span>Registered with Nepal Tourism Board · Licence {site.licenseNo}</span>}
        </div>
      </div>
    </footer>
  );
}
