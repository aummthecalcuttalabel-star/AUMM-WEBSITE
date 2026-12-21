"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { addToCart } from "@/lib/cart-actions";
import { formatMoney, type ProductCardData } from "@/lib/shopify";
import Placeholder from "./Placeholder";
import QuickView from "./QuickView";
import Swatches from "./Swatches";
import WishlistButton from "./WishlistButton";

export default function ProductCard({ product }: { product: ProductCardData }) {
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [pending, start] = useTransition();

  const variants = product.variants.edges.map((e) => e.node);
  const single = variants.length === 1;
  const first = product.featuredImage;
  const second = product.images.edges[1]?.node;
  const price = product.priceRange.minVariantPrice;
  const compare = product.compareAtPriceRange.minVariantPrice;
  const onSale = Number(compare.amount) > Number(price.amount);
  const soldOut = !product.availableForSale;

  function onAdd() {
    // Ek hi variant ho to seedha bag me, warna size/colour chunne ke liye Quick View
    if (!single || !variants[0]?.availableForSale) {
      setOpen(true);
      return;
    }
    start(async () => {
      await addToCart(variants[0].id);
      setAdded(true);
      setTimeout(() => setAdded(false), 2200);
    });
  }

  return (
    <div className="group">
      <div className="gold-frame relative aspect-[3/4] overflow-hidden bg-pearl">
        <Link
          href={`/products/${product.handle}`}
          className="absolute inset-0"
          aria-label={product.title}
        >
          {first ? (
            <>
              <Image
                src={first.url}
                alt={first.altText ?? product.title}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-all duration-[900ms] group-hover:scale-[1.03] group-hover:opacity-0"
              />
              {second && (
                <Image
                  src={second.url}
                  alt={second.altText ?? product.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover opacity-0 transition-all duration-[900ms] group-hover:scale-[1.03] group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <Placeholder className="absolute inset-0" />
          )}
        </Link>

        <WishlistButton
          handle={product.handle}
          className="absolute right-4 top-4 z-20"
        />

        {soldOut && (
          <span className="absolute left-4 top-4 z-20 bg-ivory/90 px-3 py-1 text-[9px] uppercase tracking-luxe text-emerald-deep">
            Sold out
          </span>
        )}

        {/* Hover pe Quick View (mobile pe hover nahi hota, wahan Add to Bag kaam aata hai) */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute inset-x-5 bottom-5 z-20 hidden translate-y-3 bg-ivory/95 py-2.5 text-[10px] uppercase tracking-luxe text-emerald-deep opacity-0 transition-all duration-500 hover:bg-emerald-deep hover:text-ivory group-hover:translate-y-0 group-hover:opacity-100 md:block"
        >
          Quick View
        </button>
      </div>

      <div className="mt-5">
        <Link href={`/products/${product.handle}`}>
          <h3 className="font-serif text-lg font-normal leading-snug text-emerald-deep transition-colors hover:text-gold-dark">
            {product.title}
          </h3>
        </Link>
        <p className="mt-1 text-sm tracking-wide text-ink/70">
          {onSale && (
            <span className="mr-2 text-ink/40 line-through">
              {formatMoney(compare)}
            </span>
          )}
          {formatMoney(price)}
        </p>

        <div className="mt-3">
          <Swatches options={product.options} />
        </div>

        <button
          type="button"
          onClick={onAdd}
          disabled={soldOut || pending}
          className="mt-4 w-full border border-gold-light py-3 text-[10px] uppercase tracking-luxe text-emerald-deep transition-colors duration-500 hover:border-emerald-deep hover:bg-emerald-deep hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40"
        >
          {soldOut ? "Sold Out" : pending ? "Adding…" : added ? "Added ✓" : "Add to Bag"}
        </button>
      </div>

      {open && <QuickView product={product} onClose={() => setOpen(false)} />}
    </div>
  );
}
