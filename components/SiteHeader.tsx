import { HeaderNav } from "@/components/HeaderNav";
import { mainNav } from "@/lib/navigation";
import { site } from "@/lib/site";

export function SiteHeader() {
  return <HeaderNav items={mainNav} siteName={site.name} />;
}
