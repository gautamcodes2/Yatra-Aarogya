/**
 * Site-wide settings. Edit these values to update the whole site.
 */
export const site = {
  name: "Yatra Aarogya",
  description:
    "Trekking, cultural tours, pilgrimages and adventure across Nepal, Bhutan, Tibet and India, with a local Himalayan team.",
  /** Short line shown in the footer. */
  tagline:
    "Local Himalayan travel experts for trekking, cultural tours, pilgrimages and adventure in Nepal, Bhutan, Tibet and India.",

  /**
   * Your WhatsApp number in international format, digits only, without "+" or spaces.
   * Example for a Nepali mobile: "9779812345678".
   * Every "Book" / "Ask a question" / "WhatsApp us" button uses this number.
   */
  whatsappNumber: "977XXXXXXXXXX",

  /** Optional. Leave empty ("") to hide it from the footer. */
  email: "",
  /** Optional. Shown in the footer and on the contact page, e.g. "+977 1 4XXXXXX". */
  phone: "" as string,
  /** Optional opening hours for the contact page. */
  officeHours: "Sunday–Friday, 9:00–18:00 (Nepal time)",
  /** Social profiles. Add e.g. { label: "Facebook", href: "https://facebook.com/..." }. */
  social: [] as { label: string; href: string }[],
  address: "Thamel, Kathmandu, Nepal",
  /** Optional: your Nepal Tourism Board registration / licence number. */
  licenseNo: "",
} as const;

/** Builds a wa.me link that opens WhatsApp with a pre-filled message. */
export function whatsappLink(message?: string): string {
  const number = site.whatsappNumber.replace(/\D/g, "");
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
