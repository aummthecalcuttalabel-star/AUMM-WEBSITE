"use client";

import Image from "next/image";
import { useState } from "react";
import type { Img } from "@/lib/shopify";
import Placeholder from "./Placeholder";

export default function ProductGallery({
  images,
  title,
}: {
  images: Img[];
  title: string;
}) {
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return <Placeholder className="aspect-[3/4] w-full" />;
  }

  const current = images[active];

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {images.length > 1 && (
        <div className="flex gap-3 md:w-20 md:flex-col">
          {images.map((img, i) => (
            <button
              key={img.url}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={`relative aspect-[3/4] w-16 shrink-0 overflow-hidden border transition-colors md:w-full ${
                i === active ? "border-gold" : "border-transparent"
              }`}
            >
              <Image
                src={img.url}
                alt={img.altText ?? title}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
      <div className="gold-frame relative aspect-[3/4] flex-1 overflow-hidden bg-pearl">
        <Image
          src={current.url}
          alt={current.altText ?? title}
          fill
          priority
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
