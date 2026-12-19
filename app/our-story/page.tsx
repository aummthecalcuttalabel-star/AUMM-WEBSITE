import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = { title: "Our Story" };

export default function OurStory() {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-20 text-center md:px-10">
      <SectionHeading eyebrow="AUMM" title="Our Story" />

      {/* TODO: Apni asli brand story yahan likho */}
      <div className="mt-14 space-y-7 text-base font-light leading-8 text-ink/70">
        <p>
          AUMM is born in Calcutta, a city of quiet grandeur, of old
          courtyards, of craft passed from hand to hand.
        </p>
        <p>
          Each piece is imagined as a modern heirloom: heritage embroidery,
          considered silhouettes, and fabrics chosen to feel as beautiful as
          they look.
        </p>
        <p>
          We design for the woman who celebrates with grace, someone who
          wears elegance as an expression, never an effort.
        </p>
      </div>

      <Link href="/collections" className="btn-green mt-14">
        Explore the Collection
      </Link>
    </section>
  );
}
