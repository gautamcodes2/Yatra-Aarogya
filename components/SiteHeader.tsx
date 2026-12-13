import Link from "next/link";
import { LogoMark } from "@/components/Icons";
import { site, whatsappLink } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5 text-white no-underline">
          <LogoMark />
          <span className="font-display text-[19px] font-extrabold tracking-tight">{site.name}</span>
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
          <Link href="/#treks" className="py-2.5 text-white hover:text-white">
            Treks
          </Link>
          <Link href="/#guide" className="py-2.5 text-slate-300 hover:text-white">
            Difficulty guide
          </Link>
          <Link href="/#contact" className="py-2.5 text-slate-300 hover:text-white">
            Contact
          </Link>
        </nav>
        <a
          href={whatsappLink(`Hello ${site.name}, I'd like help planning a trek in Nepal.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-lg bg-saffron px-5 text-[15px] font-semibold text-white hover:bg-saffron-dark"
        >
          Plan my trek
        </a>
      </div>
    </header>
  );
}
