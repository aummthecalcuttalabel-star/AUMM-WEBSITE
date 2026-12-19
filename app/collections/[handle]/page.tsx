import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { getCollection } from "@/lib/shopify";

export const revalidate = 60;

type Props = { params: { handle: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCollection(params.handle);
  return { title: c?.title ?? "Collection", description: c?.description };
}

export default async function CollectionPage({ params }: Props) {
  const collection = await getCollection(params.handle);
  if (!collection) notFound();

  const products = collection.products.edges.map((e) => e.node);

  return (
    <section className="mx-auto max-w-7xl px-5 pt-20 md:px-10">
      <SectionHeading eyebrow="Collection" title={collection.title} />
      {collection.description && (
        <p className="mx-auto mt-8 max-w-xl text-center text-sm font-light leading-7 text-ink/60">
          {collection.description}
        </p>
      )}
      {products.length > 0 ? (
        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-14 md:gap-x-8 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-sm text-ink/50">
          Is collection me abhi koi product nahi hai.
        </p>
      )}
    </section>
  );
}
