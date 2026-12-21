import Image from "next/image";
import Link from "next/link";
import type { Collection } from "@/lib/shopify";
import Placeholder from "./Placeholder";
import { ArrowRight } from "./icons";

export default function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <Link href={`/collections/${collection.handle}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-pearl">
        {collection.image ? (
          <Image
            src={collection.image.url}
            alt={collection.image.altText ?? collection.title}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          />
        ) : (
          <Placeholder className="absolute inset-0" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/80 via-emerald-deep/10 to-transparent" />
        <div className="pointer-events-none absolute inset-3 border border-gold-light/0 transition-all duration-700 group-hover:inset-2 group-hover:border-gold-light/70" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 px-3 pb-5 text-ivory">
          <span className="text-center font-serif text-lg md:text-xl">
            {collection.title}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-gold-light transition-transform duration-500 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
