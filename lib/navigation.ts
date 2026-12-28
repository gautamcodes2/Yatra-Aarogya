/**
 * Main menu and footer links. Built from the catalog, services and blog data
 * so new countries, experiences or articles show up automatically.
 */
import { activeCategories } from "@/lib/blog";
import { countries, experiences, slugify } from "@/lib/catalog";
import { services } from "@/lib/content";

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; href: string; links: NavLink[] };
export type NavItem = {
  label: string;
  href: string;
  /** Short summary shown under the item in the mobile menu. */
  summary?: string;
  /** Simple dropdown list. */
  links?: NavLink[];
  /** Multi-column mega menu. */
  groups?: NavGroup[];
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    links: [
      { label: "Our Story", href: "/about#story" },
      { label: "Company Overview", href: "/about#overview" },
      { label: "Mission & Vision", href: "/about#mission" },
      { label: "Our Team", href: "/about#team" },
      { label: "Why Choose Us", href: "/about#why" },
      { label: "Responsible Tourism", href: "/about#responsible" },
      { label: "Our Partners", href: "/about#partners" },
    ],
  },
  {
    label: "Destinations",
    href: "/destinations",
    groups: countries.map((c) => ({
      label: c.name,
      href: `/destinations/${c.slug}`,
      links: c.places.map((p) => ({ label: p.name, href: `/destinations/${c.slug}#${slugify(p.name)}` })),
    })),
  },
  {
    label: "Experiences",
    href: "/experiences",
    groups: experiences
      .filter((e) => e.slug !== "international")
      .map((e) => ({
        label: e.name,
        href: `/experiences/${e.slug}`,
        links: e.categories.slice(0, 6).map((cat) => ({ label: cat, href: `/experiences/${e.slug}#${slugify(cat)}` })),
      })),
  },
  {
    label: "Travel Services",
    href: "/services",
    links: services.map((s) => ({ label: s.name, href: `/services#${s.slug}` })),
  },
  {
    label: "Travel Blog",
    href: "/blog",
    links: [
      ...activeCategories().map((c) => ({ label: c, href: `/blog#${slugify(c)}` })),
      { label: "All articles", href: "/blog" },
    ],
  },
  {
    label: "Contact Us",
    href: "/contact",
    links: [
      { label: "Contact Information", href: "/contact#info" },
      { label: "Office Location", href: "/contact#location" },
      { label: "Send an Enquiry", href: "/contact#enquiry" },
      { label: "WhatsApp", href: "/contact#info" },
      { label: "Frequently Asked Questions", href: "/contact#faqs" },
    ],
  },
];

for (const item of mainNav) {
  const children = item.groups?.map((g) => g.label) ?? item.links?.map((l) => l.label);
  if (children) item.summary = children.slice(0, 4).join(" · ");
}

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/about#team" },
      { label: "Travel Services", href: "/services" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Experiences",
    links: experiences.map((e) => ({ label: e.name, href: `/experiences/${e.slug}` })),
  },
  {
    title: "Destinations",
    links: [
      ...countries.map((c) => ({ label: c.name, href: `/destinations/${c.slug}` })),
      { label: "Travel Blog", href: "/blog" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQs", href: "/contact#faqs" },
      { label: "Plan Your Journey", href: "/contact#enquiry" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];
