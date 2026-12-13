import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-6 px-6 py-9 text-sm text-body">
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-lg font-extrabold text-navy">{site.name}</span>
          <span>{site.address}</span>
          {site.licenseNo && <span>Registered with Nepal Tourism Board · Licence {site.licenseNo}</span>}
        </div>
        <div className="flex flex-wrap items-start gap-x-6 gap-y-2">
          <Link href="/#treks" className="text-body hover:text-navy">
            All treks
          </Link>
          <Link href="/#guide" className="text-body hover:text-navy">
            Difficulty guide
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-body hover:text-navy">
            WhatsApp
          </a>
          {site.email && (
            <a href={`mailto:${site.email}`} className="text-body hover:text-navy">
              {site.email}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
