import Link from "next/link";
import type { Crumb } from "@/lib/seo";

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="bg-[#FBF6EE] border-b border-[#EFE7DA]" aria-label="Breadcrumb">
      <ol className="max-w-[1480px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center gap-1.5 text-xs text-[#675b51]">
        {items.map(({ path, label }, index) => (
          <li key={path} className="flex items-center gap-1.5">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-[#8D2626] font-semibold">{label}</span>
            ) : (
              <Link href={path} className="hover:text-[#8D2626]">{label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
