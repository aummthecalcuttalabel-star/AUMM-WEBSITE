import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CollectionCard from "@/components/CollectionCard";
import { getCollections } from "@/lib/shopify";

export const revalidate = 60;
export const metadata: Metadata = { title: "Collections" };

export default async function CollectionsPage() {
  const collections = await getCollections(24);

  return (
    <section className="mx-auto max-w-7xl px-5 pt-20 md:px-10">
      <SectionHeading eyebrow="AUMM" title="Collections" />
      <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-8 lg:grid-cols-4">
        {collections.map((c) => (
          <CollectionCard key={c.id} collection={c} />
        ))}
      </div>
    </section>
  );
}
