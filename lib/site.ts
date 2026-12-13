/**
 * Site-wide settings. Edit these values to update the whole site.
 */
export const site = {
  name: "Yatra Aarogya",
  description:
    "Guided teahouse treks in Nepal: Everest, Annapurna, Langtang, Manaslu, Mustang and beyond, with government-licensed local guides.",

  /**
   * Your WhatsApp number in international format, digits only, without "+" or spaces.
   * Example for a Nepali mobile: "9779812345678".
   * Every "Book" / "Ask a question" / "WhatsApp us" button uses this number.
   */
  whatsappNumber: "977XXXXXXXXXX",

  /** Optional. Leave empty ("") to hide it from the footer. */
  email: "",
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
