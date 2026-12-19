"use client";

import Link from "next/link";
import { useState } from "react";

export default function MobileMenu({
  items,
}: {
  items: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="flex h-8 w-8 flex-col items-start justify-center gap-1.5"
      >
        <span className="block h-px w-6 bg-emerald-deep" />
        <span className="block h-px w-4 bg-gold" />
        <span className="block h-px w-6 bg-emerald-deep" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-emerald-deep">
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute right-6 top-6 text-3xl font-light text-gold-light"
          >
            ×
          </button>
          <div className="flex h-full flex-col items-center justify-center gap-9">
            <span className="font-serif text-4xl font-light tracking-[0.5em] text-gold-light">
              AUMM
            </span>
            <div className="gold-rule" />
            {items.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                onClick={() => setOpen(false)}
                className="font-serif text-2xl font-light uppercase tracking-[0.2em] text-ivory transition-colors hover:text-gold-light"
              >
                {i.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
