import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import CollectionCard from "@/components/CollectionCard";
import ProductCard from "@/components/ProductCard";
import { getCollections, getNewProducts } from "@/lib/shopify";

export const revalidate = 60;

export default async function Home() {
  const [collections, products] = await Promise.all([
    getCollections(8),
    getNewProducts(4),
  ]);

  const heroImage =
    collections.find((c) => c.image)?.image ??
    products.find((p) => p.featuredImage)?.featuredImage ??
    null;

  return (
    <>
      <Hero image={heroImage} />

      {/* Values strip */}
      <div className="mx-auto mt-14 flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 text-center text-[10px] uppercase tracking-luxe text-emerald/80">
        <span>Handcrafted</span>
        <span className="text-gold">◆</span>
        <span>Heritage Embroidery</span>
        <span className="text-gold">◆</span>
        <span>Made in Calcutta</span>
      </div>

      {/* Explore the Collection */}
      <section className="mx-auto mt-24 max-w-7xl px-5 md:px-10">
        <SectionHeading eyebrow="Curated for you" title="Explore the Collection" />
        {collections.length > 0 ? (
          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-8 lg:grid-cols-4">
            {collections.slice(0, 4).map((c) => (
              <CollectionCard key={c.id} collection={c} />
            ))}
          </div>
        ) : (
          <p className="mt-14 text-center text-sm text-ink/50">
            Shopify me collections add karo, wo yahan automatically dikhengi.
          </p>
        )}
        {collections.length > 4 && (
          <div className="mt-14 text-center">
            <Link href="/collections" className="btn-gold">
              View All Collections
            </Link>
          </div>
        )}
      </section>

      {/* Brand statement on deep green */}
      <section className="mt-28 bg-emerald-deep py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <p className="eyebrow !text-gold-light">Our Philosophy</p>
          <p className="mt-8 font-serif text-3xl font-light italic leading-snug text-ivory md:text-5xl">
            “Where the quiet grandeur of Calcutta meets the modern woman.”
          </p>
          <div className="gold-rule my-10" />
          <Link href="/our-story" className="btn-light">
            Read Our Story
          </Link>
        </div>
      </section>

      {/* New arrivals */}
      {products.length > 0 && (
        <section className="mx-auto mt-28 max-w-7xl px-5 md:px-10">
          <SectionHeading eyebrow="Just in" title="New Arrivals" />
          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-14 md:gap-x-8 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/new-arrivals" className="btn-gold">
              Shop New Arrivals
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
