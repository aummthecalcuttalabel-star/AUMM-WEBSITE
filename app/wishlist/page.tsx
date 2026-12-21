"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import PageTitle from "@/components/PageTitle";
import { useWishlist } from "@/lib/wishlist";
import type { ProductCardData } from "@/lib/shopify";

export default function WishlistPage() {
  const { handles } = useWishlist();
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const key = handles.join(",");

  useEffect(() => {
    if (!key) {
      setProducts([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(`/api/wishlist?handles=${encodeURIComponent(key)}`)
      .then((r) => r.json())
      .then((d) => !cancelled && setProducts(d.products ?? []))
      .catch(() => !cancelled && setProducts([]))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [key]);

  return (
    <>
    <PageTitle
      eyebrow="Saved for later"
      title="Wishlist"
      crumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
    />
    <section className="mx-auto max-w-7xl px-5 pb-28 pt-12 md:px-10">

      {loading ? (
        <p className="mt-14 text-center text-sm text-ink/50">Loading…</p>
      ) : products.length === 0 ? (
        <div className="mt-14 text-center">
          <p className="text-sm font-light text-ink/60">
            Your wishlist is empty. Tap the heart on any piece to save it here.
          </p>
          <Link href="/collections" className="btn-green mt-8">
            Explore Collections
          </Link>
        </div>
      ) : (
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
