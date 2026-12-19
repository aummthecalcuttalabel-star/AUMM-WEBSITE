"use client";

import { useMemo, useState } from "react";
import { useFormStatus } from "react-dom";
import { addToCart } from "@/lib/cart-actions";
import { formatMoney, type Variant } from "@/lib/shopify";

type Option = { name: string; values: string[] };

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={disabled || pending}
      className="btn-green w-full disabled:cursor-not-allowed disabled:opacity-40"
    >
      {disabled ? "Sold Out" : pending ? "Adding…" : "Add to Bag"}
    </button>
  );
}

export default function ProductForm({
  options,
  variants,
}: {
  options: Option[];
  variants: Variant[];
}) {
  const initial = useMemo(() => {
    const v = variants.find((x) => x.availableForSale) ?? variants[0];
    return Object.fromEntries(
      (v?.selectedOptions ?? []).map((o) => [o.name, o.value])
    ) as Record<string, string>;
  }, [variants]);

  const [selected, setSelected] = useState<Record<string, string>>(initial);

  const variant = variants.find((v) =>
    v.selectedOptions.every((o) => selected[o.name] === o.value)
  );

  // Single "Default Title" variant ho to option picker dikhane ki zarurat nahi
  const showOptions = !(
    options.length === 1 && options[0].values[0] === "Default Title"
  );

  const onSale =
    variant?.compareAtPrice &&
    Number(variant.compareAtPrice.amount) > Number(variant.price.amount);

  return (
    <div>
      {variant && (
        <p className="font-serif text-2xl text-gold-dark">
          {onSale && variant.compareAtPrice && (
            <span className="mr-3 text-lg text-ink/40 line-through">
              {formatMoney(variant.compareAtPrice)}
            </span>
          )}
          {formatMoney(variant.price)}
        </p>
      )}
      <p className="mt-1 text-[11px] tracking-widest text-ink/45">
        Inclusive of all taxes
      </p>

      {showOptions &&
        options.map((opt) => (
          <div key={opt.name} className="mt-8">
            <p className="eyebrow !text-emerald">
              {opt.name}:{" "}
              <span className="text-ink/60">{selected[opt.name]}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {opt.values.map((val) => {
                const active = selected[opt.name] === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() =>
                      setSelected((s) => ({ ...s, [opt.name]: val }))
                    }
                    className={`min-w-[3rem] border px-4 py-2.5 text-xs tracking-widest transition-colors ${
                      active
                        ? "border-emerald-deep bg-emerald-deep text-ivory"
                        : "border-gold-light text-emerald-deep hover:border-gold"
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

      <form
        action={variant ? addToCart.bind(null, variant.id) : undefined}
        className="mt-10"
      >
        <SubmitButton disabled={!variant || !variant.availableForSale} />
      </form>
    </div>
  );
}
