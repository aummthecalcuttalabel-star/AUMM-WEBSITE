import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import PageTitle from "@/components/PageTitle";
import Placeholder from "@/components/Placeholder";
import CartLineControls from "@/components/CartLineControls";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { formatMoney, getCart, getNewProducts } from "@/lib/shopify";

export const metadata: Metadata = { title: "Your Shopping Bag" };
export const dynamic = "force-dynamic";

export default async function CartPage() {
  const cartId = cookies().get("cartId")?.value;
  const cart = cartId ? await getCart(cartId) : null;
  const lines = cart?.lines.edges.map((e) => e.node) ?? [];
  const empty = !cart || lines.length === 0;

  // Khali bag me Shopify ke naye products suggest karte hain
  const suggestions = empty ? await getNewProducts(4) : [];

  return (
    <>
      <PageTitle
        eyebrow="Shopping"
        title="Your Shopping Bag"
        crumbs={[{ label: "Home", href: "/" }, { label: "Your Bag" }]}
      />

      {empty ? (
        <>
          <section className="mx-auto max-w-xl px-5 py-20 text-center">
            <p className="font-serif text-2xl font-light text-ink/70">Your bag is empty.</p>
            <p className="mt-3 text-sm font-light text-ink/55">
              Discover pieces made to be treasured.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/collections" className="btn-green">Explore Collections</Link>
              <Link href="/new-arrivals" className="btn-gold">New Arrivals</Link>
            </div>
          </section>
          {suggestions.length > 0 && (
            <section className="mx-auto max-w-7xl px-5 pb-24 md:px-10">
              <SectionHeading eyebrow="Just in" title="New Arrivals" />
              <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-12 md:gap-x-6 lg:grid-cols-4">
                {suggestions.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-28 pt-12 md:px-10 lg:grid-cols-[1fr_24rem] lg:gap-20">
          <div>
            <div className="flex items-center justify-between border-b border-gold-light/60 pb-4">
              <p className="text-[10px] uppercase tracking-luxe text-emerald/80">
                {cart.totalQuantity} {cart.totalQuantity === 1 ? "item" : "items"}
              </p>
              <Link href="/collections" className="link-gold">Continue Shopping</Link>
            </div>

            <ul className="divide-y divide-gold-light/60">
              {lines.map((line) => {
                const m = line.merchandise;
                const img = m.image ?? m.product.featuredImage;
                const variantLabel = m.selectedOptions
                  .filter((o) => o.value !== "Default Title")
                  .map((o) => `${o.name}: ${o.value}`)
                  .join("  ·  ");
                const unit = {
                  amount: String(Number(line.cost.totalAmount.amount) / line.quantity),
                  currencyCode: line.cost.totalAmount.currencyCode,
                };
                return (
                  <li key={line.id} className="flex gap-5 py-8 md:gap-8">
                    <Link
                      href={`/products/${m.product.handle}`}
                      className="group relative aspect-[3/4] w-24 shrink-0 overflow-hidden bg-pearl md:w-36"
                    >
                      {img ? (
                        <Image
                          src={img.url}
                          alt={img.altText ?? m.product.title}
                          fill
                          sizes="144px"
                          className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                        />
                      ) : (
                        <Placeholder className="absolute inset-0" />
                      )}
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-5">
                      <div className="flex justify-between gap-4">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${m.product.handle}`}
                            className="font-serif text-xl text-emerald-deep transition-colors duration-500 hover:text-gold-dark md:text-2xl"
                          >
                            {m.product.title}
                          </Link>
                          {variantLabel && (
                            <p className="mt-2 text-xs tracking-wider text-ink/55">{variantLabel}</p>
                          )}
                          <p className="mt-2 text-xs tracking-wider text-ink/45">
                            {formatMoney(unit)} each
                          </p>
                        </div>
                        <p className="shrink-0 font-serif text-xl text-gold-dark">
                          {formatMoney(line.cost.totalAmount)}
                        </p>
                      </div>
                      <CartLineControls lineId={line.id} quantity={line.quantity} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Order summary */}
          <aside className="h-fit border border-gold-light/70 bg-pearl/50 p-7 md:p-9 lg:sticky lg:top-32">
            <p className="eyebrow">Order Summary</p>
            <div className="my-5 h-px w-12 bg-gold" />
            <dl className="space-y-4 text-sm text-ink/70">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="text-emerald-deep">{formatMoney(cart.cost.subtotalAmount)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd>Calculated at checkout</dd>
              </div>
            </dl>
            <div className="mt-6 flex items-baseline justify-between border-t border-gold-light/70 pt-6">
              <span className="eyebrow !text-emerald">Estimated Total</span>
              <span className="font-serif text-3xl text-emerald-deep">
                {formatMoney(cart.cost.totalAmount)}
              </span>
            </div>
            <Link href="/checkout" className="btn-green mt-8 w-full">
              Proceed to Checkout
            </Link>
            <p className="mt-5 text-center text-[11px] leading-5 tracking-wide text-ink/50">
              Complimentary shipping across India. Taxes and final shipping are confirmed on the secure checkout page.
            </p>
          </aside>
        </section>
      )}
    </>
  );
}
