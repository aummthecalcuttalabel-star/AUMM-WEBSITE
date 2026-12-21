"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import type { ProductCardData } from "@/lib/shopify";
import ProductForm from "./ProductForm";
import Placeholder from "./Placeholder";
import { CloseIcon } from "./icons";

export default function QuickView({
  product,
  onClose,
}: {
  product: ProductCardData;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const img = product.featuredImage;
  const variants = product.variants.edges.map((e) => e.node);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-emerald-deep/70 p-0 backdrop-blur-sm md:items-center md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.title}`}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-ivory md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-emerald-deep hover:text-gold-dark"
        >
          <CloseIcon />
        </button>

        <div className="relative aspect-[3/4] bg-pearl md:aspect-auto md:min-h-[480px]">
          {img ? (
            <Image
              src={img.url}
              alt={img.altText ?? product.title}
              fill
              sizes="(min-width: 768px) 420px, 100vw"
              className="object-cover"
            />
          ) : (
            <Placeholder className="absolute inset-0" />
          )}
        </div>

        <div className="p-7 md:p-10">
          <p className="eyebrow">AUMM · The Calcutta Label</p>
          <h3 className="display mt-3 text-3xl leading-tight">{product.title}</h3>
          <div className="my-6 h-px w-14 bg-gold" />
          <ProductForm
            options={product.options}
            variants={variants}
            onAdded={onClose}
          />
          <Link
            href={`/products/${product.handle}`}
            className="mt-6 inline-block border-b border-gold text-[11px] uppercase tracking-luxe text-emerald-deep hover:text-gold-dark"
          >
            View full details
          </Link>
        </div>
      </div>
    </div>
  );
}
