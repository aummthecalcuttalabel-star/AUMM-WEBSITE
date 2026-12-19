import Link from "next/link";
import { cookies } from "next/headers";
import { getCart } from "@/lib/shopify";
import MobileMenu from "./MobileMenu";

export const NAV = [
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Collections", href: "/collections" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

export default async function Header() {
  const cartId = cookies().get("cartId")?.value;
  const cart = cartId ? await getCart(cartId) : null;
  const count = cart?.totalQuantity ?? 0;

  return (
    <header className="sticky top-0 z-40 border-b border-gold-light/60 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <div className="flex w-1/3 items-center">
          <MobileMenu items={NAV} />
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.slice(0, 2).map((n) => (
              <Link key={n.href} href={n.href} className="nav-link">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link href="/" className="w-1/3 text-center" aria-label="AUMM home">
          <span className="logo-gold block font-serif text-3xl font-light tracking-[0.5em] md:text-4xl">
            AUMM
          </span>
          <span className="mt-1 block text-[9px] uppercase tracking-luxe text-emerald/80">
            The Calcutta Label
          </span>
        </Link>

        <div className="flex w-1/3 items-center justify-end gap-8">
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.slice(2).map((n) => (
              <Link key={n.href} href={n.href} className="nav-link">
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/cart" className="nav-link whitespace-nowrap">
            Bag{count > 0 ? ` (${count})` : ""}
          </Link>
        </div>
      </div>
    </header>
  );
}
