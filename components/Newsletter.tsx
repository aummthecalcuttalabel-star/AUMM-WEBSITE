"use client";

import { useState, useTransition } from "react";
import { subscribeNewsletter } from "@/lib/newsletter-action";

export default function Newsletter() {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    start(async () => {
      const r = await subscribeNewsletter(data);
      setMsg({ ok: r.ok, text: r.message });
      if (r.ok) form.reset();
    });
  }

  return (
    <div className="mx-auto max-w-xl px-6 text-center">
      <p className="eyebrow">Stay in touch</p>
      <h2 className="display mt-3 text-3xl md:text-4xl">Join Our Exclusive List</h2>
      <p className="mx-auto mt-4 max-w-md text-sm font-light leading-7 text-ink/65">
        Be the first to know about new collections and private previews.
      </p>
      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Your email address"
          className="min-w-0 flex-1 border border-gold-light bg-ivory px-5 py-4 text-sm text-emerald-deep placeholder:text-ink/40 focus:border-gold focus:outline-none"
        />
        <button type="submit" disabled={pending} className="btn-green disabled:opacity-60">
          {pending ? "Please wait…" : "Subscribe"}
        </button>
      </form>
      {msg && (
        <p
          role="status"
          className={`mt-4 text-sm ${msg.ok ? "text-emerald" : "text-red-800/80"}`}
        >
          {msg.text}
        </p>
      )}
    </div>
  );
}
