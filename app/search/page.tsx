import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import ProductCard from "@/components/ProductCard";
import { SearchIcon } from "@/components/icons";
import { searchProducts } from "@/lib/shopify";

export const metadata: Metadata = { title: "Search" };
export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = (searchParams.q ?? "").trim();
  const products = q ? await searchProducts(q) : [];

  return (
    <>
      <PageTitle
        eyebrow="Find your piece"
        title="Search"
        crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      <section className="mx-auto max-w-7xl px-5 pb-28 pt-12 md:px-10">
        <form action="/search" className="mx-auto flex max-w-xl border-b border-gold">
          <label htmlFor="q" className="sr-only">Search products</label>
          <input
            id="q"
            name="q"
            defaultValue={q}
            autoFocus
            placeholder="Search for a kurta, saree, anarkali…"
            className="min-w-0 flex-1 bg-transparent px-1 py-4 text-sm text-emerald-deep placeholder:text-ink/40 focus:outline-none"
          />
          <button type="submit" aria-label="Search" className="px-2 text-emerald-deep transition-colors duration-500 hover:text-gold-dark">
            <SearchIcon />
          </button>
        </form>

        {q && products.length === 0 && (
          <p className="mt-14 text-center text-sm text-ink/55">No results for “{q}”. Try a different word.</p>
        )}
        {products.length > 0 && (
          <div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
