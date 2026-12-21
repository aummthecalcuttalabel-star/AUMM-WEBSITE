"use client";

import { useTransition } from "react";
import { removeLine, setLineQuantity } from "@/lib/cart-actions";

// Bag me quantity +/- aur Remove. Shopify cart seedha update hota hai.
export default function CartLineControls({
  lineId,
  quantity,
}: {
  lineId: string;
  quantity: number;
}) {
  const [pending, start] = useTransition();

  return (
    <div className={`flex items-center gap-6 transition-opacity ${pending ? "opacity-50" : ""}`}>
      <div className="flex items-center border border-gold-light">
        <button
          type="button"
          disabled={pending}
          onClick={() => start(() => setLineQuantity(lineId, quantity - 1))}
          className="h-10 w-10 text-lg text-emerald-deep transition-colors duration-500 hover:bg-pearl disabled:cursor-wait"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="w-10 text-center text-sm" aria-live="polite">
          {quantity}
        </span>
        <button
          type="button"
          disabled={pending}
          onClick={() => start(() => setLineQuantity(lineId, quantity + 1))}
          className="h-10 w-10 text-lg text-emerald-deep transition-colors duration-500 hover:bg-pearl disabled:cursor-wait"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <button
        type="button"
        disabled={pending}
        onClick={() => start(() => removeLine(lineId))}
        className="text-[10px] uppercase tracking-luxe text-ink/45 transition-colors duration-500 hover:text-gold-dark disabled:cursor-wait"
      >
        Remove
      </button>
    </div>
  );
}
