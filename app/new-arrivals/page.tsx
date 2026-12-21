import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";
import CollectionCard from "@/components/CollectionCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getCollections, getNewProducts } from "@/lib/shopify";
import { siteImage } from "@/lib/site-images";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "New Arrivals",
  description: "Discover our latest collection of timeless elegance.",
};

export default async function NewArrivalsPage() {
  const [products, collections] = await Promise.all([
    getNewProducts(48),
    getCollections(8),
  ]);

  // Banner photo: public/images/hero-new-arrivals.jpg, warna sabse naye product ki photo
  const heroSrc =
    siteImage("hero-new-arrivals") ?? products.find((p) => p.featuredImage)?.featuredImage?.url ?? null;

  return (
    <>
      <PageHero
        eyebrow="Just in"
        title="New Arrivals"
        subtitle="Discover our latest collection of timeless elegance."
        src={heroSrc}
        alt="AUMM new arrivals"
        crumbs={[{ label: "Home", href: "/" }, { label: "New Arrivals" }]}
        cta={products.length ? { label: "Explore Now", href: "#pieces" } : undefined}
      />

      <section id="pieces" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-8 pt-16 md:px-10 md:pt-20">
        <ProductGrid
          products={products}
          emptyText="New pieces are on their way. Please check back soon."
        />
      </section>

      {collections.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-4 pt-20 md:px-10">
          <Reveal>
            <SectionHeading eyebrow="Continue exploring" title="Shop by Collection" />
          </Reveal>
          <Reveal className="mt-12 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
            {collections.slice(0, 4).map((c) => (
              <CollectionCard key={c.id} collection={c} />
            ))}
          </Reveal>
          <div className="mt-12 text-center">
            <Link href="/collections" className="btn-gold">
              View All Collections
            </Link>
          </div>
        </section>
      )}
      <div className="h-24" />
    </>
  );
}
