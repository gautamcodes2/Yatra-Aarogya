import { ChatIcon } from "@/components/Icons";
import { site, whatsappLink } from "@/lib/site";

/** Floating "Chat on WhatsApp" button shown on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(`Hello ${site.name}, I have a question about travelling in the Himalayas.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-[#128C4A] px-5 font-semibold text-white shadow-lg shadow-black/20 hover:bg-[#0E7A40]"
    >
      <ChatIcon size={22} />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
