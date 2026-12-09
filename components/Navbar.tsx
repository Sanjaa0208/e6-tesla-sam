import Link from "next/link";
import { products } from "@/data";

/**
 * Site navigation, mounted once in app/layout.tsx.
 * NOTE: the original index.html had no navbar; this is new so the separate
 * product pages are reachable. Remove <Navbar /> from the layout to drop it.
 */
export function Navbar() {
  return (
    <nav
      aria-label="Үндсэн цэс"
      className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between gap-6 bg-white/80 px-6 backdrop-blur-[12px]"
    >
      <Link href="/" className="shrink-0 text-[15px] font-medium text-ink">
        Model Y
      </Link>
      <ul className="flex items-center gap-5 overflow-x-auto text-[13px] font-medium whitespace-nowrap text-ink-2">
        {products.map((p) => (
          <li key={p.slug}>
            <Link href={`/products/${p.slug}`} className="hover:text-ink">
              {p.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
