import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-20 text-center md:px-10">
      <SectionHeading eyebrow="We'd love to hear from you" title="Contact" />

      {/* TODO: Apni asli details yahan daalo */}
      <div className="mt-14 grid gap-10 border border-gold-light/70 bg-pearl px-8 py-14 md:grid-cols-2">
        <div>
          <p className="eyebrow !text-emerald">Email</p>
          <a
            href="mailto:hello@aummlanel.in"
            className="mt-3 block font-serif text-2xl text-emerald-deep hover:text-gold-dark"
          >
            hello@aummlanel.in
          </a>
        </div>
        <div>
          <p className="eyebrow !text-emerald">WhatsApp</p>
          <a
            href="https://wa.me/910000000000"
            className="mt-3 block font-serif text-2xl text-emerald-deep hover:text-gold-dark"
          >
            +91 00000 00000
          </a>
        </div>
      </div>
    </section>
  );
}
