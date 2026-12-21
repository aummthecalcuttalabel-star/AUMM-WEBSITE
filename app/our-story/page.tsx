import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Placeholder from "@/components/Placeholder";
import Reveal from "@/components/Reveal";
import { ArrowRight, DiamondIcon, FlowerIcon, ScissorsIcon } from "@/components/icons";
import { siteImage } from "@/lib/site-images";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "AUMM is a celebration of Indian craftsmanship, inspired by the rich heritage of Calcutta and crafted for the modern woman.",
};

const PILLARS = [
  { icon: FlowerIcon, title: "Handcrafted", text: "Made with thoughtful detailing." },
  { icon: ScissorsIcon, title: "Heritage Craft", text: "Inspired by timeless traditions." },
  { icon: DiamondIcon, title: "Timeless Design", text: "Created to be treasured." },
];

export default function OurStory() {
  const heritage = siteImage("heritage");
  const craft = siteImage("craft");
  const heroSrc = siteImage("hero-story") ?? heritage;

  return (
    <>
      <PageHero
        eyebrow="AUMM · The Calcutta Label"
        title="Our Story"
        subtitle="The Art of Timeless Craft, rooted in the culture of Calcutta."
        src={heroSrc}
        alt="Calcutta heritage architecture"
        focal="50% 40%"
        size="lg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Story" }]}
      />

      {/* Editorial: text + overlapping photographs */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <p className="eyebrow">The Art of Timeless Craft</p>
          <h2 className="display mt-4 text-4xl leading-tight md:text-5xl">
            A modern heirloom, <em className="italic text-gold-dark">born in Calcutta.</em>
          </h2>
          <div className="my-8 h-px w-16 bg-gold" />
          {/* TODO: Apni asli brand story yahan likho (neeche ke 3 paragraphs replace karo) */}
          <div className="space-y-6 text-base font-light leading-8 text-ink/70">
            <p>
              AUMM is born in Calcutta, a city of quiet grandeur, of old courtyards, of craft
              passed from hand to hand.
            </p>
            <p>
              Each piece is imagined as a modern heirloom: heritage embroidery, considered
              silhouettes, and fabrics chosen to feel as beautiful as they look.
            </p>
            <p>
              We design for the woman who celebrates with grace, someone who wears elegance as an
              expression, never an effort.
            </p>
          </div>
          <Link href="/collections" className="btn-green mt-10">
            Explore the Collection <ArrowRight />
          </Link>
        </Reveal>

        <Reveal delay={150} className="relative mx-auto w-full max-w-xl pb-16 pr-10 lg:max-w-none">
          <div className="gold-frame relative aspect-[4/5] overflow-hidden bg-pearl">
            {heritage ? (
              <Image
                src={heritage}
                alt="Calcutta heritage architecture"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            ) : (
              <Placeholder className="absolute inset-0" />
            )}
          </div>
          <div className="absolute bottom-0 right-0 h-48 w-40 overflow-hidden border-[6px] border-ivory bg-pearl shadow-xl md:h-64 md:w-52">
            {craft ? (
              <Image src={craft} alt="Hand embroidery detail" fill sizes="208px" className="object-cover" />
            ) : (
              <Placeholder className="absolute inset-0" dark />
            )}
          </div>
        </Reveal>
      </section>

      {/* Pillars */}
      <section className="border-y border-gold-light/50 bg-pearl/60">
        <Reveal className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3 md:gap-0">
          {PILLARS.map((h, i) => (
            <div
              key={h.title}
              className={`text-center md:px-8 ${i > 0 ? "md:border-l md:border-gold-light/70" : ""}`}
            >
              <h.icon className="mx-auto h-9 w-9 text-gold" />
              <h3 className="mt-5 text-xs uppercase tracking-luxe text-emerald-deep">{h.title}</h3>
              <p className="mt-2 font-serif text-lg text-ink/65">{h.text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Philosophy */}
      <section className="pattern-lattice bg-emerald-deep py-24 text-center">
        <Reveal className="mx-auto max-w-3xl px-6">
          <p className="eyebrow !text-gold-light">Our Philosophy</p>
          <p className="mt-8 font-serif text-3xl font-light italic leading-snug text-ivory md:text-5xl">
            “Where the quiet grandeur of Calcutta meets the modern woman.”
          </p>
          <div className="gold-rule mt-10" />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/new-arrivals" className="btn-light">New Arrivals</Link>
            <Link href="/contact" className="btn-light">Get in Touch</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
