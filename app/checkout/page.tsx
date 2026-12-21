import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import PageTitle from "@/components/PageTitle";
import Placeholder from "@/components/Placeholder";
import { continueToCheckout } from "@/lib/cart-actions";
import { formatMoney, getCart } from "@/lib/shopify";

export const metadata: Metadata = { title: "Checkout" };
export const dynamic = "force-dynamic";

const STEPS = ["Bag", "Review", "Secure Payment"];

// Payment, address aur order Shopify ke secure hosted checkout pe hote hain (waisa hi jaisa pehle tha).
// Ye page sirf review dikhata hai aur customer ko Shopify checkout pe bhejta hai.
export default async function CheckoutPage() {
  const cartId = cookies().get("cartId")?.value;
  const cart = cartId ? await getCart(cartId) : null;
  const lines = cart?.lines.edges.map((e) => e.node) ?? [];
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Your Bag", href: "/cart" },
    { label: "Checkout" },
  ];

  if (!cart || lines.length === 0) {
    return (
      <>
        <PageTitle eyebrow="Checkout" title="Checkout" crumbs={crumbs} />
        <section className="mx-auto max-w-xl px-5 py-20 text-center">
          <p className="font-serif text-2xl font-light text-ink/70">Your bag is empty.</p>
          <p className="mt-3 text-sm font-light text-ink/55">Add a piece to your bag to check out.</p>
          <Link href="/collections" className="btn-green mt-10">Explore Collections</Link>
        </section>
      </>
    );
  }

  return (
    <>
      <PageTitle eyebrow="Almost yours" title="Checkout" crumbs={crumbs} />

      {/* Steps */}
      <ol className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-3 px-5 text-[10px] uppercase tracking-luxe md:gap-5">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-center gap-3 md:gap-5">
            <span className={`flex items-center gap-2 ${i === 1 ? "text-emerald-deep" : "text-ink/40"}`}>
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border text-[9px] ${
                  i === 1 ? "border-emerald-deep bg-emerald-deep text-ivory" : i === 0 ? "border-gold text-gold-dark" : "border-gold-light"
                }`}
              >
                {i === 0 ? "✓" : i + 1}
              </span>
              <span className="hidden sm:inline">{s}</span>
            </span>
            {i < STEPS.length - 1 && <span className="h-px w-6 bg-gold/60 md:w-12" />}
          </li>
        ))}
      </ol>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-28 pt-14 md:px-10 lg:grid-cols-[1fr_26rem] lg:gap-20">
        {/* Left: note + hand-off */}
        <form action={continueToCheckout} className="order-2 lg:order-1">
          <p className="eyebrow">Order note</p>
          <h2 className="display mt-3 text-3xl">Anything we should know?</h2>
          <div className="my-6 h-px w-16 bg-gold" />
          <label htmlFor="note" className="field-label">Gift message or special instructions (optional)</label>
          <textarea
            id="note"
            name="note"
            rows={4}
            maxLength={500}
            defaultValue={cart.note ?? ""}
            className="field mt-2 resize-none"
            placeholder="Add a note to your order"
          />

          <div className="mt-10 border border-gold-light/70 bg-pearl/50 p-6 md:p-8">
            <p className="eyebrow !text-emerald">Next: secure payment</p>
            <p className="mt-3 text-sm font-light leading-7 text-ink/70">
              Your contact details, shipping address and payment are entered on Shopify&apos;s
              secure checkout. Shipping and taxes are confirmed there before you pay.
            </p>
          </div>

          <button type="submit" className="btn-green mt-8 w-full sm:w-auto sm:min-w-[20rem]">
            Continue to Secure Payment
          </button>
          <div className="mt-6">
            <Link href="/cart" className="link-gold">Back to Bag</Link>
          </div>
        </form>

        {/* Right: summary */}
        <aside className="order-1 h-fit border border-gold-light/70 bg-pearl/50 p-7 md:p-9 lg:sticky lg:top-32 lg:order-2">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Order Summary</p>
            <Link href="/cart" className="text-[10px] uppercase tracking-luxe text-ink/50 transition-colors hover:text-gold-dark">Edit</Link>
          </div>
          <div className="my-5 h-px w-12 bg-gold" />

          <ul className="divide-y divide-gold-light/60">
            {lines.map((line) => {
              const m = line.merchandise;
              const img = m.image ?? m.product.featuredImage;
              const label = m.selectedOptions
                .filter((o) => o.value !== "Default Title")
                .map((o) => o.value)
                .join(" / ");
              return (
                <li key={line.id} className="flex gap-4 py-5 first:pt-0">
                  <div className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden bg-pearl">
                    {img ? (
                      <Image src={img.url} alt={img.altText ?? m.product.title} fill sizes="64px" className="object-cover" />
                    ) : (
                      <Placeholder className="absolute inset-0" />
                    )}
                    <span className="absolute -right-0 -top-0 flex h-5 min-w-[1.25rem] items-center justify-center bg-emerald-deep px-1 text-[10px] text-ivory">
                      {line.quantity}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-serif text-lg leading-snug text-emerald-deep">{m.product.title}</p>
                      {label && <p className="mt-1 text-xs tracking-wider text-ink/55">{label}</p>}
                    </div>
                    <p className="shrink-0 text-sm text-ink/75">{formatMoney(line.cost.totalAmount)}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <dl className="mt-6 space-y-3 border-t border-gold-light/70 pt-6 text-sm text-ink/70">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd className="text-emerald-deep">{formatMoney(cart.cost.subtotalAmount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>Calculated at next step</dd>
            </div>
          </dl>
          <div className="mt-5 flex items-baseline justify-between border-t border-gold-light/70 pt-5">
            <span className="eyebrow !text-emerald">Estimated Total</span>
            <span className="font-serif text-3xl text-emerald-deep">{formatMoney(cart.cost.totalAmount)}</span>
          </div>
        </aside>
      </section>
    </>
  );
}
