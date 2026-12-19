import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import ProductForm from "@/components/ProductForm";
import { getProduct } from "@/lib/shopify";

export const revalidate = 60;

type Props = { params: { handle: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct(params.handle);
  if (!p) return { title: "Product" };
  return {
    title: p.title,
    description: p.description.slice(0, 160),
    openGraph: p.featuredImage ? { images: [p.featuredImage.url] } : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params.handle);
  if (!product) notFound();

  const images = product.allImages.edges.map((e) => e.node);
  const variants = product.variants.edges.map((e) => e.node);

  return (
    <section className="mx-auto max-w-7xl px-5 pt-12 md:px-10 md:pt-16">
      <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
        <ProductGallery images={images} title={product.title} />

        <div className="md:sticky md:top-32 md:self-start">
          <p className="eyebrow">AUMM · The Calcutta Label</p>
          <h1 className="display mt-4 text-4xl leading-tight md:text-5xl">
            {product.title}
          </h1>
          <div className="my-7 h-px w-16 bg-gold" />

          <ProductForm options={product.options} variants={variants} />

          {product.descriptionHtml && (
            <div className="mt-12 border-t border-gold-light/60 pt-8">
              <p className="eyebrow !text-emerald">Details</p>
              <div
                className="prose-aumm mt-5"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
