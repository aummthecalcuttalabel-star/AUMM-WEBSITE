import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import SectionHeading from "@/components/SectionHeading";
import Placeholder from "@/components/Placeholder";
import { removeLine, setLineQuantity } from "@/lib/cart-actions";
import { formatMoney, getCart } from "@/lib/shopify";

export const metadata: Metadata = { title: "Your Bag" };
export const dynamic = "force-dynamic";

export default async function CartPage() {
  const cartId = cookies().get("cartId")?.value;
  const cart = cartId ? await getCart(cartId) : null;
  const lines = cart?.lines.edges.map((e) => e.node) ?? [];

  return (
    <section className="mx-auto max-w-5xl px-5 pt-20 md:px-10">
      <SectionHeading eyebrow="Shopping" title="Your Bag" />

      {!cart || lines.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-sm font-light text-ink/60">Your bag is empty.</p>
          <Link href="/collections" className="btn-green mt-8">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-14 divide-y divide-gold-light/60 border-y border-gold-light/60">
            {lines.map((line) => {
              const m = line.merchandise;
              const img = m.image ?? m.product.featuredImage;
              const variantLabel = m.selectedOptions
                .filter((o) => o.value !== "Default Title")
                .map((o) => o.value)
                .join(" / ");
              return (
                <li key={line.id} className="flex gap-5 py-7">
                  <Link
                    href={`/products/${m.product.handle}`}
                    className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden bg-pearl md:w-32"
                  >
                    {img ? (
                      <Image
                        src={img.url}
                        alt={img.altText ?? m.product.title}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    ) : (
                      <Placeholder className="absolute inset-0" />
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link
                          href={`/products/${m.product.handle}`}
                          className="font-serif text-xl text-emerald-deep hover:text-gold-dark"
                        >
                          {m.product.title}
                        </Link>
                        {variantLabel && (
                          <p className="mt-1 text-xs tracking-widest text-ink/50">
                            {variantLabel}
                          </p>
                        )}
                      </div>
                      <p className="text-sm tracking-widest text-gold-dark">
                        {formatMoney(line.cost.totalAmount)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-gold-light">
                        <form
                          action={setLineQuantity.bind(
                            null,
                            line.id,
                            line.quantity - 1
                          )}
                        >
                          <button
                            className="h-9 w-9 text-lg text-emerald-deep hover:bg-pearl"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                        </form>
                        <span className="w-9 text-center text-sm">
                          {line.quantity}
                        </span>
                        <form
                          action={setLineQuantity.bind(
                            null,
                            line.id,
                            line.quantity + 1
                          )}
                        >
                          <button
                            className="h-9 w-9 text-lg text-emerald-deep hover:bg-pearl"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </form>
                      </div>

                      <form action={removeLine.bind(null, line.id)}>
                        <button className="text-[10px] uppercase tracking-luxe text-ink/45 transition-colors hover:text-gold-dark">
                          Remove
                        </button>
                      </form>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto mt-10 max-w-sm">
            <div className="flex items-baseline justify-between">
              <span className="eyebrow !text-emerald">Subtotal</span>
              <span className="font-serif text-3xl text-emerald-deep">
                {formatMoney(cart.cost.subtotalAmount)}
              </span>
            </div>
            <p className="mt-2 text-xs font-light text-ink/50">
              Shipping and taxes are calculated at checkout.
            </p>
            <a href={cart.checkoutUrl} className="btn-green mt-8 w-full">
              Proceed to Checkout
            </a>
            <Link
              href="/collections"
              className="mt-5 block text-center text-[10px] uppercase tracking-luxe text-ink/50 hover:text-gold-dark"
            >
              Continue Shopping
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
