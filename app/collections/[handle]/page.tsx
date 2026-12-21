import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import CollectionChips from "@/components/CollectionChips";
import CollectionCard from "@/components/CollectionCard";
import ProductGrid from "@/components/ProductGrid";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getCollection, getCollections } from "@/lib/shopify";

export const revalidate = 60;

type Props = { params: { handle: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCollection(params.handle);
  return {
    title: c?.title ?? "Collection",
    description: c?.description || undefined,
    openGraph: c?.image ? { images: [c.image.url] } : undefined,
  };
}

export default async function CollectionPage({ params }: Props) {
  const [collection, all] = await Promise.all([
    getCollection(params.handle),
    getCollections(24),
  ]);
  if (!collection) notFound();

  const products = collection.products.edges.map((e) => e.node);
  const heroSrc =
    collection.image?.url ?? products.find((p) => p.featuredImage)?.featuredImage?.url ?? null;
  const others = all.filter((c) => c.handle !== collection.handle).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="Collection"
        title={collection.title}
        subtitle={collection.description ? collection.description.slice(0, 140) : undefined}
        src={heroSrc}
        alt={collection.image?.altText ?? collection.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Collections", href: "/collections" },
          { label: collection.title },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 pb-8 pt-12 md:px-10 md:pt-16">
        <CollectionChips collections={all} activeHandle={collection.handle} />
        <div className="mt-12">
          <ProductGrid
            products={products}
            emptyText="This collection has no pieces yet. Please check back soon."
          />
        </div>
      </section>

      {others.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-24 pt-20 md:px-10">
          <Reveal>
            <SectionHeading eyebrow="Continue exploring" title="More Collections" />
          </Reveal>
          <Reveal className="mt-12 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
            {others.map((c) => (
              <CollectionCard key={c.id} collection={c} />
            ))}
          </Reveal>
        </section>
      )}
    </>
  );
}
