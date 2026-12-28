"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CloseIcon, LogoMark } from "@/components/Icons";
import type { NavItem } from "@/lib/navigation";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
      className={`transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  );
}

/**
 * Site header with dropdown / mega menus on desktop and an accordion drawer
 * on mobile. Menus close on navigation, Escape and outside click.
 */
export function HeaderNav({ items, siteName }: { items: NavItem[]; siteName: string }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setExpanded(null);
  };

  // Reset transient menus if the header is ever hidden by Activity.
  useLayoutEffect(() => () => closeAll(), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const hoverOpen = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-forest-dark/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
        <Link href="/" onNavigate={closeAll} className="flex items-center gap-2.5 text-white no-underline hover:text-white">
          <LogoMark />
          <span className="font-display text-[19px] font-extrabold tracking-tight">{siteName}</span>
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1 text-[15px]">
            {items.map((item) => {
              const hasMenu = Boolean(item.links || item.groups);
              const isOpen = openMenu === item.label;
              if (!hasMenu) {
                return (
                  <li key={item.label}>
                    <Link href={item.href} onNavigate={closeAll} className="block rounded-md px-3 py-2.5 text-white/85 hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li
                  key={item.label}
                  className={item.groups ? "" : "relative"}
                  onMouseEnter={() => hoverOpen(item.label)}
                  onMouseLeave={hoverClose}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenMenu(isOpen ? null : item.label)}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-2.5 ${
                      isOpen ? "text-gold" : "text-white/85 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <Chevron open={isOpen} />
                  </button>
                  {isOpen && item.links && (
                    <div className="absolute top-full left-0 z-50 pt-2">
                      <ul className="min-w-64 rounded-[14px] border border-line bg-white p-2 text-navy shadow-2xl shadow-black/20">
                        {item.links.map((l) => (
                          <li key={l.label + l.href}>
                            <Link
                              href={l.href}
                              onNavigate={closeAll}
                              className="block rounded-lg px-3.5 py-2.5 text-[15px] text-navy hover:bg-ground hover:text-saffron"
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {isOpen && item.groups && (
                    <div className="absolute inset-x-0 top-full z-50 px-6 pt-2">
                      <div className="mx-auto max-w-7xl rounded-[18px] border border-line bg-white p-7 text-navy shadow-2xl shadow-black/20">
                        <div className="grid grid-cols-3 gap-x-8 gap-y-7 2xl:grid-cols-6">
                          {item.groups.map((g) => (
                            <div key={g.label} className="flex flex-col gap-2">
                              <Link
                                href={g.href}
                                onNavigate={closeAll}
                                className="font-display text-[17px] font-bold text-navy hover:text-saffron"
                              >
                                {g.label}
                              </Link>
                              <ul className="flex flex-col gap-1.5">
                                {g.links.map((l) => (
                                  <li key={l.label}>
                                    <Link href={l.href} onNavigate={closeAll} className="text-sm text-body hover:text-saffron">
                                      {l.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 border-t border-line pt-4">
                          <Link href={item.href} onNavigate={closeAll} className="text-sm font-semibold text-saffron">
                            View all {item.label.toLowerCase()} →
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact#enquiry"
            onNavigate={closeAll}
            className="hidden min-h-11 items-center rounded-lg bg-sand px-5 text-[15px] font-semibold text-navy hover:bg-sand-dark hover:text-navy sm:inline-flex"
          >
            Plan Your Journey
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-white hover:bg-white/10 xl:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-black/50" onClick={closeAll} />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-white text-navy shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <span className="font-display text-lg font-extrabold">{siteName}</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={closeAll}
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg hover:bg-ground"
              >
                <CloseIcon size={22} />
              </button>
            </div>
            <ul className="flex-1 px-6">
              {items.map((item) => {
                const children = item.groups
                  ? item.groups.map((g) => ({ label: g.label, href: g.href }))
                  : (item.links ?? []);
                const isExpanded = expanded === item.label;
                return (
                  <li key={item.label} className="border-b border-line py-4">
                    <div className="flex items-start justify-between gap-3">
                      <Link href={item.href} onNavigate={closeAll} className="flex flex-col gap-1 text-navy hover:text-navy">
                        <span className="text-lg font-semibold">{item.label}</span>
                        {item.summary && <span className="text-sm text-muted">{item.summary}</span>}
                      </Link>
                      {children.length > 0 && (
                        <button
                          type="button"
                          aria-label={`${isExpanded ? "Hide" : "Show"} ${item.label} links`}
                          aria-expanded={isExpanded}
                          onClick={() => setExpanded(isExpanded ? null : item.label)}
                          className="inline-flex size-10 flex-none cursor-pointer items-center justify-center rounded-lg text-body hover:bg-ground"
                        >
                          <Chevron open={isExpanded} />
                        </button>
                      )}
                    </div>
                    {isExpanded && (
                      <ul className="mt-3 flex flex-col gap-1 border-l-2 border-sand pl-4">
                        {children.map((c) => (
                          <li key={c.label + c.href}>
                            <Link href={c.href} onNavigate={closeAll} className="block py-1.5 text-[15px] text-body hover:text-saffron">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="p-6">
              <Link
                href="/contact#enquiry"
                onNavigate={closeAll}
                className="flex min-h-12 items-center justify-center rounded-[10px] bg-navy font-semibold tracking-wide text-white uppercase hover:bg-forest hover:text-white"
              >
                Plan Your Journey
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
