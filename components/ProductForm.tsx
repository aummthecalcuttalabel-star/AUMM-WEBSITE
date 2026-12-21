"use client";

import { useEffect, useMemo, useState } from "react";
import { useFormStatus } from "react-dom";
import { addToCart } from "@/lib/cart-actions";
import { formatMoney, type ProductOption, type Variant } from "@/lib/shopify";
import { resolveColor } from "./Swatches";

const isColor = (name: string) => /^colou?rs?$/i.test(name.trim());

function SubmitButton({ disabled, label }: { disabled: boolean; label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={disabled || pending}
      className="btn-green w-full disabled:cursor-not-allowed disabled:opacity-40"
    >
      {pending ? "Adding…" : label}
    </button>
  );
}

export default function ProductForm({
  options,
  variants,
  onAdded,
  onVariantChange,
}: {
  options: ProductOption[];
  variants: Variant[];
  onAdded?: () => void;
  onVariantChange?: (v: Variant | undefined) => void;
}) {
  const initial = useMemo(() => {
    const v = variants.find((x) => x.availableForSale) ?? variants[0];
    return Object.fromEntries(
      (v?.selectedOptions ?? []).map((o) => [o.name, o.value])
    ) as Record<string, string>;
  }, [variants]);

  const [selected, setSelected] = useState<Record<string, string>>(initial);
  const [added, setAdded] = useState(false);

  const variant = variants.find((v) =>
    v.selectedOptions.every((o) => selected[o.name] === o.value)
  );

  useEffect(() => {
    onVariantChange?.(variant);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant?.id]);

  // Single "Default Title" variant ho to option picker dikhane ki zarurat nahi
  const showOptions = !(
    options.length === 1 && options[0].values[0] === "Default Title"
  );

  const onSale =
    variant?.compareAtPrice &&
    Number(variant.compareAtPrice.amount) > Number(variant.price.amount);

  function choose(name: string, value: string) {
    const next = { ...selected, [name]: value };
    const exact = variants.some((v) =>
      v.selectedOptions.every((o) => next[o.name] === o.value)
    );
    if (exact) return setSelected(next);
    // Ye combination Shopify me nahi hai: isi value wala sabse pehla (available) variant chuno
    const fallback =
      variants.find(
        (v) => v.availableForSale && v.selectedOptions.some((o) => o.name === name && o.value === value)
      ) ?? variants.find((v) => v.selectedOptions.some((o) => o.name === name && o.value === value));
    if (fallback)
      setSelected(Object.fromEntries(fallback.selectedOptions.map((o) => [o.name, o.value])));
  }

  // Is value ka koi bhi available variant (baaki chunaav ke saath)?
  function available(name: string, value: string) {
    return variants.some(
      (v) =>
        v.availableForSale &&
        v.selectedOptions.every((o) =>
          o.name === name ? o.value === value : selected[o.name] === o.value
        )
    );
  }

  const label = !variant || !variant.availableForSale ? "Sold Out" : added ? "Added to Bag ✓" : "Add to Bag";

  return (
    <div>
      {variant && (
        <p className="font-serif text-3xl text-gold-dark">
          {onSale && variant.compareAtPrice && (
            <span className="mr-3 text-xl text-ink/40 line-through">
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
        options.map((opt) => {
          const colorMode =
            isColor(opt.name) &&
            opt.values.every((val) =>
              resolveColor(val, opt.optionValues?.find((ov) => ov.name === val)?.swatch?.color)
            );
          return (
            <div key={opt.name} className="mt-8">
              <p className="eyebrow !text-emerald">
                {opt.name}: <span className="text-ink/60">{selected[opt.name]}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {opt.values.map((val) => {
                  const active = selected[opt.name] === val;
                  const avail = available(opt.name, val);
                  if (colorMode) {
                    const color = resolveColor(
                      val,
                      opt.optionValues?.find((ov) => ov.name === val)?.swatch?.color
                    )!;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => choose(opt.name, val)}
                        aria-label={`${opt.name} ${val}${avail ? "" : " (sold out)"}`}
                        aria-pressed={active}
                        title={val}
                        className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 ${
                          active ? "border-gold ring-1 ring-gold ring-offset-2 ring-offset-ivory" : "border-gold-light hover:border-gold"
                        } ${avail ? "" : "opacity-40"}`}
                      >
                        <span className="h-6 w-6 rounded-full border border-black/10" style={{ background: color }} />
                        {!avail && <span className="absolute h-px w-9 rotate-45 bg-ink/50" />}
                      </button>
                    );
                  }
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => choose(opt.name, val)}
                      aria-pressed={active}
                      aria-label={`${opt.name} ${val}${avail ? "" : " (sold out)"}`}
                      className={`min-w-[3rem] border px-4 py-2.5 text-xs tracking-widest transition-all duration-500 ${
                        active
                          ? "border-emerald-deep bg-emerald-deep text-ivory"
                          : "border-gold-light text-emerald-deep hover:border-gold"
                      } ${avail ? "" : "text-ink/35 line-through"}`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

      <form
        action={
          variant
            ? async () => {
                await addToCart(variant.id);
                setAdded(true);
                setTimeout(() => setAdded(false), 2400);
                onAdded?.();
              }
            : undefined
        }
        className="mt-10"
      >
        <SubmitButton disabled={!variant || !variant.availableForSale} label={label} />
      </form>
    </div>
  );
}
