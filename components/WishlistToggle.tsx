"use client";

import { useWishlist } from "@/lib/wishlist";
import { HeartIcon } from "./icons";

// Product page ka text wala "Add to Wishlist" button.
export default function WishlistToggle({ handle }: { handle: string }) {
  const { handles, toggle } = useWishlist();
  const active = handles.includes(handle);
  return (
    <button
      type="button"
      onClick={() => toggle(handle)}
      aria-pressed={active}
      className="mx-auto flex items-center gap-2.5 text-[11px] uppercase tracking-luxe text-emerald-deep transition-colors duration-500 hover:text-gold-dark"
    >
      <HeartIcon className="h-[18px] w-[18px]" filled={active} />
      {active ? "Saved to Wishlist" : "Add to Wishlist"}
    </button>
  );
}
