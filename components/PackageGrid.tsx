import { PackageCard } from "@/components/PackageCard";
import type { Package } from "@/lib/packages";
import { getPackageCover } from "@/lib/photos";

export function PackageGrid({ packages }: { packages: Package[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {packages.map((p, i) => (
        <li key={p.slug}>
          <PackageCard pkg={p} coverSrc={getPackageCover(p)} preload={i < 3} />
        </li>
      ))}
    </ul>
  );
}
