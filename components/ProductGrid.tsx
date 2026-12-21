"use client";

import { useMemo, useState } from "react";
import type { ProductCardData } from "@/lib/shopify";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

type Sort = "featured" | "low" | "high" | "az";

const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "low", label: "Price: Low to High" },
  { value: "high", label: "Price: High to Low" },
  { value: "az", label: "Name: A to Z" },
];

// Collection / New Arrivals ka grid: sort aur "In stock" filter. Data poora Shopify ka hai.
export default function ProductGrid({
  products,
  emptyText = "No pieces to show yet.",
}: {
  products: ProductCardData[];
  emptyText?: string;
}) {
  const [sort, setSort] = useState<Sort>("featured");
  const [inStock, setInStock] = useState(false);

  const shown = useMemo(() => {
    let list = inStock ? products.filter((p) => p.availableForSale) : [...products];
    const price = (p: ProductCardData) => Number(p.priceRange.minVariantPrice.amount);
    if (sort === "low") list.sort((a, b) => price(a) - price(b));
    if (sort === "high") list.sort((a, b) => price(b) - price(a));
    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [products, sort, inStock]);

  if (products.length === 0) {
    return <p className="py-16 text-center text-sm font-light text-ink/55">{emptyText}</p>;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-gold-light/60 py-4">
        <p className="text-[10px] uppercase tracking-luxe text-emerald/80" aria-live="polite">
          {shown.length} {shown.length === 1 ? "piece" : "pieces"}
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <label className="flex cursor-pointer items-center gap-3 text-[10px] uppercase tracking-luxe text-emerald-deep">
            <input
              type="checkbox"
              checked={inStock}
              onChange={(e) => setInStock(e.target.checked)}
              className="peer sr-only"
            />
            <span className="flex h-4 w-4 items-center justify-center border border-gold transition-colors duration-500 peer-checked:bg-emerald-deep peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
              {inStock && <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" />}
            </span>
            In stock only
          </label>
          <label className="flex items-center gap-3 text-[10px] uppercase tracking-luxe text-emerald-deep">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="cursor-pointer border-0 border-b border-gold-light bg-transparent py-1 pr-6 text-[11px] normal-case tracking-wide text-emerald-deep transition-colors focus:border-gold focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-sm font-light text-ink/60">No pieces match your selection.</p>
          <button type="button" onClick={() => setInStock(false)} className="btn-gold mt-6">
            Show all pieces
          </button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-14 md:gap-x-6 lg:grid-cols-4">
          {shown.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
