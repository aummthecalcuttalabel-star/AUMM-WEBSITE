import Image from "next/image";
import Link from "next/link";
import type { Img } from "@/lib/shopify";
import Placeholder from "./Placeholder";

export default function Hero({ image }: { image: Img | null }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-8 md:px-10 md:pt-12">
      <div className="grid items-stretch gap-0 border border-gold-light/70 bg-pearl md:grid-cols-12">
        <div className="flex flex-col items-center justify-center px-8 py-16 text-center md:col-span-5 md:py-24">
          <p className="eyebrow">The Calcutta Label</p>
          <h1 className="display mt-6 text-5xl leading-[1.1] md:text-6xl lg:text-7xl">
            A New Expression
            <br />
            <em className="font-light italic text-gold-dark">of Elegance</em>
          </h1>
          <div className="gold-rule my-8" />
          <p className="max-w-xs text-sm font-light leading-7 text-ink/65">
            Heritage embroidery, reimagined in silhouettes made for the
            modern celebration.
          </p>
          <Link href="/collections" className="btn-green mt-10">
            Discover the Collection
          </Link>
        </div>

        <div className="gold-frame relative min-h-[460px] md:col-span-7 md:min-h-[680px]">
          {image ? (
            <Image
              src={image.url}
              alt={image.altText ?? "AUMM collection"}
              fill
              priority
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          ) : (
            <Placeholder className="absolute inset-0" />
          )}
        </div>
      </div>
    </section>
  );
}
