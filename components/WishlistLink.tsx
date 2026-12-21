"use client";

import Link from "next/link";
import { useWishlist } from "@/lib/wishlist";
import { HeartIcon } from "./icons";

export default function WishlistLink() {
  const { handles } = useWishlist();
  return (
    <Link href="/wishlist" className="icon-btn" aria-label="Wishlist">
      <HeartIcon />
      {handles.length > 0 && (
        <span className="absolute right-0 top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-gold px-1 text-[9px] text-ivory">
          {handles.length}
        </span>
      )}
    </Link>
  );
}
