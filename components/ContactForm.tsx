"use client";

import { useState, useTransition } from "react";
import { sendContactMessage } from "@/lib/contact-action";

export default function ContactForm() {
  const [state, setState] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    start(async () => {
      const r = await sendContactMessage(data);
      setState({ ok: r.ok, text: r.message });
      if (r.ok) form.reset();
    });
  }

  if (state?.ok) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center border border-gold-light/70 bg-ivory px-8 py-14 text-center">
        <div className="gold-rule" />
        <h3 className="display mt-8 text-3xl">Thank you</h3>
        <p className="mt-4 max-w-sm font-serif text-lg font-light leading-8 text-ink/70">
          {state.text}
        </p>
        <button type="button" onClick={() => setState(null)} className="link-gold mt-8">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate={false}>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="field-label">Name</label>
          <input id="c-name" name="name" required autoComplete="name" className="field" placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="c-email" className="field-label">Email</label>
          <input id="c-email" name="email" type="email" required autoComplete="email" className="field" placeholder="you@example.com" />
        </div>
      </div>
      <div>
        <label htmlFor="c-msg" className="field-label">Message</label>
        <textarea id="c-msg" name="message" required rows={5} className="field resize-none" placeholder="How can we help?" />
      </div>
      <div>
        <button type="submit" disabled={pending} className="btn-green w-full disabled:opacity-60 sm:w-auto sm:min-w-[14rem]">
          {pending ? "Sending…" : "Send Message"}
        </button>
        {state && !state.ok && (
          <p role="alert" className="mt-4 text-sm leading-6 text-red-800/80">
            {state.text}
          </p>
        )}
      </div>
    </form>
  );
}
