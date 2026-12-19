import Image from "next/image";
import Link from "next/link";
import type { Collection } from "@/lib/shopify";
import Placeholder from "./Placeholder";

export default function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <Link href={`/collections/${collection.handle}`} className="group block">
      <div className="gold-frame relative aspect-[3/4] overflow-hidden bg-pearl">
        {collection.image ? (
          <Image
            src={collection.image.url}
            alt={collection.image.altText ?? collection.title}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
        ) : (
          <Placeholder className="absolute inset-0" />
        )}
        <div className="absolute inset-x-0 bottom-0 z-20 h-1/3 bg-gradient-to-t from-emerald-deep/50 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      </div>
      <div className="mt-5 text-center">
        <h3 className="text-xs uppercase tracking-luxe text-emerald-deep transition-colors group-hover:text-gold-dark">
          {collection.title}
        </h3>
      </div>
    </Link>
  );
}
