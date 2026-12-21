import Link from "next/link";
import type { Collection } from "@/lib/shopify";

// Collection pages ke upar: ek collection se doosri pe seedha jaane ke liye.
export default function CollectionChips({
  collections,
  activeHandle,
}: {
  collections: Collection[];
  activeHandle?: string;
}) {
  if (collections.length === 0) return null;
  return (
    <nav
      aria-label="Collections"
      className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0"
    >
      <Link href="/collections" className="chip">
        All Collections
      </Link>
      {collections.map((c) => (
        <Link
          key={c.id}
          href={`/collections/${c.handle}`}
          aria-current={c.handle === activeHandle ? "page" : undefined}
          className={`chip ${c.handle === activeHandle ? "chip-active" : ""}`}
        >
          {c.title}
        </Link>
      ))}
    </nav>
  );
}
