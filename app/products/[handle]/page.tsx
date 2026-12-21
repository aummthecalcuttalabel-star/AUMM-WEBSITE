import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductView from "@/components/ProductView";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { AccordionItem } from "@/components/Accordion";
import { DiamondIcon, FlowerIcon, ScissorsIcon } from "@/components/icons";
import { getProduct, getRecommendedProducts } from "@/lib/shopify";
import { metafieldToHtml } from "@/lib/richtext";
import { siteUrl } from "@/lib/site-config";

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

const PROMISES = [
  { icon: FlowerIcon, label: "Handcrafted" },
  { icon: ScissorsIcon, label: "Heritage Craft" },
  { icon: DiamondIcon, label: "Timeless Design" },
];

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params.handle);
  if (!product) notFound();

  const related = (await getRecommendedProducts(product.id)).filter(
    (p) => p.handle !== product.handle
  );

  const images = product.allImages.edges.map((e) => e.node);
  const variants = product.variants.edges.map((e) => e.node);
  const collection = product.collections.edges[0]?.node;
  const care = metafieldToHtml(product.careInstructions);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Collections", href: "/collections" },
    ...(collection
      ? [{ label: collection.title, href: `/collections/${collection.handle}` }]
      : []),
    { label: product.title },
  ];

  const low = product.priceRange.minVariantPrice;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: images.map((i) => i.url),
    brand: { "@type": "Brand", name: "AUMM" },
    url: `${siteUrl}/products/${product.handle}`,
    offers: {
      "@type": "Offer",
      priceCurrency: low.currencyCode,
      price: low.amount,
      availability: product.availableForSale
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-10 md:pt-10">
        <Breadcrumbs items={crumbs} className="mb-8 md:mb-10" />

        <ProductView
          handle={product.handle}
          title={product.title}
          eyebrow={collection ? collection.title : "AUMM · The Calcutta Label"}
          images={images}
          options={product.options}
          variants={variants}
        >
          <div>
            {product.descriptionHtml && (
              <AccordionItem title="Product Details" defaultOpen>
                <div className="prose-aumm" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
              </AccordionItem>
            )}
            {care && (
              <AccordionItem title="Care Instructions">
                <div className="prose-aumm" dangerouslySetInnerHTML={{ __html: care }} />
              </AccordionItem>
            )}
            <AccordionItem title="Shipping & Returns">
              <div className="prose-aumm">
                <p>
                  Complimentary shipping across India. Read our full{" "}
                  <Link href="/policies/shipping-returns">Shipping &amp; Returns</Link> policy for
                  delivery and return details.
                </p>
              </div>
            </AccordionItem>
          </div>

          <ul className="mt-10 grid grid-cols-3 gap-3 border-y border-gold-light/60 py-7 text-center">
            {PROMISES.map((p) => (
              <li key={p.label}>
                <p.icon className="mx-auto h-7 w-7 text-gold" />
                <p className="mt-3 text-[9px] uppercase tracking-luxe text-emerald-deep">{p.label}</p>
              </li>
            ))}
          </ul>
        </ProductView>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-24 pt-24 md:px-10">
          <Reveal>
            <SectionHeading eyebrow="Complete the look" title="You May Also Like" />
          </Reveal>
          <Reveal className="mt-12 grid grid-cols-2 gap-x-3 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Reveal>
        </section>
      )}
      {related.length === 0 && <div className="h-24" />}
    </>
  );
}
