"use client";

import { useWishlist } from "@/lib/wishlist";
import { HeartIcon } from "./icons";

export default function WishlistButton({
  handle,
  className = "",
}: {
  handle: string;
  className?: string;
}) {
  const { handles, toggle } = useWishlist();
  const active = handles.includes(handle);

  return (
    <button
      type="button"
      onClick={() => toggle(handle)}
      aria-pressed={active}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-emerald-deep shadow-sm transition-colors hover:text-gold-dark ${className}`}
    >
      <HeartIcon className="h-[18px] w-[18px]" filled={active} />
    </button>
  );
}
