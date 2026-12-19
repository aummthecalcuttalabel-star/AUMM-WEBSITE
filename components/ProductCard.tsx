import Image from "next/image";
import Link from "next/link";
import { formatMoney, type ProductCardData } from "@/lib/shopify";
import Placeholder from "./Placeholder";

export default function ProductCard({ product }: { product: ProductCardData }) {
  const first = product.featuredImage;
  const second = product.images.edges[1]?.node;
  const price = product.priceRange.minVariantPrice;
  const compare = product.compareAtPriceRange.minVariantPrice;
  const onSale = Number(compare.amount) > Number(price.amount);

  return (
    <Link href={`/products/${product.handle}`} className="group block">
      <div className="gold-frame relative aspect-[3/4] overflow-hidden bg-pearl">
        {first ? (
          <>
            <Image
              src={first.url}
              alt={first.altText ?? product.title}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-opacity duration-700 group-hover:opacity-0"
            />
            {second && (
              <Image
                src={second.url}
                alt={second.altText ?? product.title}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              />
            )}
          </>
        ) : (
          <Placeholder className="absolute inset-0" />
        )}
        {!product.availableForSale && (
          <span className="absolute left-5 top-5 z-20 bg-ivory/90 px-3 py-1 text-[9px] uppercase tracking-luxe text-emerald-deep">
            Sold out
          </span>
        )}
      </div>
      <div className="mt-5 text-center">
        <h3 className="font-serif text-xl font-normal text-emerald-deep">
          {product.title}
        </h3>
        <p className="mt-1.5 text-xs tracking-widest text-gold-dark">
          {onSale && (
            <span className="mr-2 text-ink/40 line-through">
              {formatMoney(compare)}
            </span>
          )}
          {formatMoney(price)}
        </p>
      </div>
    </Link>
  );
}
