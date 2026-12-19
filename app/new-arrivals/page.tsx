import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { getNewProducts } from "@/lib/shopify";

export const revalidate = 60;
export const metadata: Metadata = { title: "New Arrivals" };

export default async function NewArrivalsPage() {
  const products = await getNewProducts(24);

  return (
    <section className="mx-auto max-w-7xl px-5 pt-20 md:px-10">
      <SectionHeading eyebrow="Just in" title="New Arrivals" />
      <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-14 md:gap-x-8 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
