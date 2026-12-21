"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LEGAL = [
  { label: "Privacy Policy", href: "/policies/privacy-policy" },
  { label: "Terms & Conditions", href: "/policies/terms-of-service" },
  { label: "Shipping & Returns", href: "/policies/shipping-returns" },
];

export default function MobileMenu({
  items,
  accountHref,
}: {
  items: { label: string; href: string }[];
  accountHref?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkCls =
    "font-serif text-2xl font-light uppercase tracking-[0.2em] text-ivory transition-colors hover:text-gold-light";

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="flex h-9 w-9 flex-col items-start justify-center gap-1.5"
      >
        <span className="block h-px w-6 bg-emerald-deep" />
        <span className="block h-px w-4 bg-gold" />
        <span className="block h-px w-6 bg-emerald-deep" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="pattern-lattice fixed inset-0 z-50 overflow-y-auto bg-emerald-deep"
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute right-6 top-6 text-3xl font-light text-gold-light"
          >
            ×
          </button>
          <div className="flex min-h-full flex-col items-center justify-center gap-7 px-6 py-20">
            <Link href="/" onClick={() => setOpen(false)} className="text-center">
              <span className="block font-serif text-4xl font-light tracking-[0.5em] text-gold-light">
                AUMM
              </span>
              <span className="mt-2 block text-[9px] uppercase tracking-luxe text-gold-light/70">
                The Calcutta Label
              </span>
            </Link>
            <div className="gold-rule" />
            {items.map((i) => (
              <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className={linkCls}>
                {i.label}
              </Link>
            ))}
            {accountHref && (
              <a href={accountHref} className={linkCls}>
                Account
              </a>
            )}
            <div className="mt-4 flex flex-col items-center gap-3 border-t border-gold/30 pt-7">
              {LEGAL.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-[10px] uppercase tracking-luxe text-ivory/60 transition-colors hover:text-gold-light"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
