"use client";

import { useCallback, useState } from "react";
import type { Img, ProductOption, Variant } from "@/lib/shopify";
import ProductForm from "./ProductForm";
import ProductGallery from "./ProductGallery";
import WishlistToggle from "./WishlistToggle";

// Product page ka upar wala hissa: gallery + title + variants + Add to Bag.
// children = neeche ke accordions (server se aate hain).
export default function ProductView({
  handle,
  title,
  eyebrow,
  images,
  options,
  variants,
  children,
}: {
  handle: string;
  title: string;
  eyebrow: string;
  images: Img[];
  options: ProductOption[];
  variants: Variant[];
  children?: React.ReactNode;
}) {
  const [active, setActive] = useState(0);

  // Colour / variant badalne pe uski photo gallery me dikhao (agar Shopify me variant ki photo set hai)
  const onVariantChange = useCallback(
    (v: Variant | undefined) => {
      const url = v?.image?.url;
      if (!url) return;
      const idx = images.findIndex((im) => im.url === url);
      if (idx >= 0) setActive(idx);
    },
    [images]
  );

  return (
    <div className="grid gap-10 md:grid-cols-2 lg:gap-20">
      <ProductGallery images={images} title={title} active={active} onActive={setActive} />

      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-4 text-4xl leading-tight md:text-5xl">{title}</h1>
        <div className="my-7 h-px w-16 bg-gold" />

        <ProductForm options={options} variants={variants} onVariantChange={onVariantChange} />

        <div className="mt-7">
          <WishlistToggle handle={handle} />
        </div>

        <div className="mt-10">{children}</div>
      </div>
    </div>
  );
}
