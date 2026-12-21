import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CollectionCard from "@/components/CollectionCard";
import Reveal from "@/components/Reveal";
import { getCollections } from "@/lib/shopify";
import { siteImage } from "@/lib/site-images";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Collections",
  description: "Explore our curated collections of timeless elegance.",
};

export default async function CollectionsPage() {
  const collections = await getCollections(24);
  const heroSrc =
    siteImage("hero-collections") ?? collections.find((c) => c.image)?.image?.url ?? null;

  return (
    <>
      <PageHero
        eyebrow="AUMM"
        title="Collections"
        subtitle="Explore our curated collections of timeless elegance."
        src={heroSrc}
        alt="AUMM collections"
        crumbs={[{ label: "Home", href: "/" }, { label: "Collections" }]}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        {collections.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 lg:grid-cols-4 lg:gap-y-0">
            {collections.map((c, i) => (
              // Desktop pe ek-ek chhodke niche khiske hue cards (editorial look)
              <Reveal
                key={c.id}
                delay={(i % 4) * 90}
                className={`lg:pb-16 ${i % 2 === 1 ? "lg:mt-16" : ""}`}
              >
                <CollectionCard collection={c} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-sm font-light text-ink/55">
            Our collections are being curated. Please check back soon.
          </p>
        )}
      </section>
    </>
  );
}
