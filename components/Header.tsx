import Link from "next/link";
import { cookies } from "next/headers";
import { getCart } from "@/lib/shopify";
import MobileMenu from "./MobileMenu";
import NavLink from "./NavLink";
import WishlistLink from "./WishlistLink";
import { BagIcon, SearchIcon, UserIcon } from "./icons";

export const NAV = [
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Collections", href: "/collections" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

const MOBILE_NAV = [
  ...NAV,
  { label: "Search", href: "/search" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Your Bag", href: "/cart" },
];

export default async function Header() {
  const cartId = cookies().get("cartId")?.value;
  const cart = cartId ? await getCart(cartId) : null;
  const count = cart?.totalQuantity ?? 0;

  // Customer account Shopify ke apne secure account page pe hota hai
  const shop = process.env.SHOPIFY_STORE_DOMAIN;
  const accountHref = shop ? `https://${shop}/account` : "/contact";

  return (
    <header className="sticky top-0 z-40 border-b border-gold-light/60 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10 md:py-5">
        <div className="flex flex-1 basis-0 items-center">
          <MobileMenu items={MOBILE_NAV} accountHref={accountHref} />
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.slice(0, 2).map((n) => (
              <NavLink key={n.href} href={n.href}>
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <Link href="/" className="shrink-0 px-2 text-center" aria-label="AUMM home">
          <span className="logo-gold block whitespace-nowrap pl-[0.4em] font-serif text-2xl font-light tracking-[0.4em] sm:text-3xl sm:tracking-[0.5em] md:text-4xl">
            AUMM
          </span>
          <span className="mt-1 block whitespace-nowrap text-[8px] uppercase tracking-[0.22em] text-emerald/80 sm:text-[9px] sm:tracking-luxe">
            The Calcutta Label
          </span>
        </Link>

        <div className="flex flex-1 basis-0 items-center justify-end gap-0.5 md:gap-2">
          <nav className="mr-5 hidden items-center gap-8 lg:flex">
            {NAV.slice(2).map((n) => (
              <NavLink key={n.href} href={n.href}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <Link href="/search" className="icon-btn" aria-label="Search">
            <SearchIcon />
          </Link>
          <a href={accountHref} className="icon-btn hidden sm:inline-flex" aria-label="Account">
            <UserIcon />
          </a>
          <span className="hidden sm:inline-flex">
            <WishlistLink />
          </span>
          <Link href="/cart" className="icon-btn" aria-label={`Bag, ${count} items`}>
            <BagIcon />
            {count > 0 && (
              <span className="absolute right-0 top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-emerald-deep px-1 text-[9px] text-ivory">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
