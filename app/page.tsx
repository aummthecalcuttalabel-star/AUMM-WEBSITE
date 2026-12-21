import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CollectionCard from "@/components/CollectionCard";
import ProductCard from "@/components/ProductCard";
import Placeholder from "@/components/Placeholder";
import Newsletter from "@/components/Newsletter";
import { ArrowRight, DiamondIcon, FlowerIcon, ScissorsIcon, SocialIcon } from "@/components/icons";
import { getCollections, getNewProducts, type Collection } from "@/lib/shopify";
import { galleryImages, siteImage } from "@/lib/site-images";
import { instagramUrl, socials } from "@/lib/site-config";

export const revalidate = 60;

// Ye 4 collections pehle dikhengi (Shopify me inka handle yahi rakho).
// Inme se jo nahi milengi, uski jagah baaki collections se bhar jayega.
const FEATURED_HANDLES = [
  "festive-edit",
  "the-saree-collection",
  "the-anarkali-edit",
  "signature-embroidery",
];

function pickFeatured(all: Collection[]): Collection[] {
  const picked = FEATURED_HANDLES.map((h) => all.find((c) => c.handle === h)).filter(
    (c): c is Collection => !!c
  );
  for (const c of all) {
    if (picked.length >= 4) break;
    if (!picked.includes(c)) picked.push(c);
  }
  return picked.slice(0, 4);
}

const HIGHLIGHTS = [
  {
    icon: FlowerIcon,
    title: "Handcrafted",
    text: "Made with thoughtful detailing.",
  },
  {
    icon: ScissorsIcon,
    title: "Heritage Craft",
    text: "Inspired by timeless traditions.",
  },
  {
    icon: DiamondIcon,
    title: "Timeless Design",
    text: "Created to be treasured.",
  },
];

export default async function Home() {
  const [collections, products] = await Promise.all([
    getCollections(24),
    getNewProducts(4),
  ]);

  const featured = pickFeatured(collections);
  const heroSrc =
    siteImage("hero") ??
    collections.find((c) => c.image)?.image?.url ??
    products.find((p) => p.featuredImage)?.featuredImage?.url ??
    null;
  const heritage = siteImage("heritage");
  const craft = siteImage("craft");
  const gallery = galleryImages(6);
  const galleryTiles: (string | null)[] =
    gallery.length > 0 ? gallery : [null, null, null, null];

  return (
    <>
      {/* C. Hero */}
      <Hero src={heroSrc} alt="AUMM, The Calcutta Label" />

      {/* D. Brand highlights */}
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-8 text-center text-[10px] uppercase tracking-luxe text-emerald/80">
        <span>Handcrafted</span>
        <span className="hidden text-gold sm:inline">|</span>
        <span>Heritage Embroidery</span>
        <span className="hidden text-gold sm:inline">|</span>
        <span>Made in Calcutta</span>
      </div>

      {/* E. Explore the Collection */}
      <section className="mx-auto mt-10 max-w-7xl px-5 md:px-10">
        <Reveal>
          <SectionHeading title="Explore the Collection" />
        </Reveal>
        {featured.length > 0 ? (
          <Reveal className="mt-12 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
            {featured.map((c) => (
              <CollectionCard key={c.id} collection={c} />
            ))}
          </Reveal>
        ) : (
          <p className="mt-12 text-center text-sm text-ink/50">
            Shopify me collections add karo, wo yahan automatically dikhengi.
          </p>
        )}
      </section>

      {/* F. New Arrivals */}
      {products.length > 0 && (
        <section className="mx-auto mt-24 max-w-7xl px-5 md:px-10">
          <Reveal>
            <SectionHeading title="New Arrivals" />
          </Reveal>
          <Reveal className="mt-12 grid grid-cols-2 gap-x-3 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Reveal>
          <div className="mt-14 text-center">
            <Link href="/new-arrivals" className="btn-gold">
              Shop New Arrivals
            </Link>
          </div>
        </section>
      )}

      {/* G. Our Story / Craftsmanship */}
      <section className="mt-28 grid md:grid-cols-2">
        <Reveal className="relative min-h-[380px] bg-pearl md:min-h-[540px]">
          {heritage ? (
            <Image
              src={heritage}
              alt="Calcutta heritage architecture"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <Placeholder className="absolute inset-0" />
          )}
          <div className="absolute bottom-6 right-6 h-40 w-32 overflow-hidden border-4 border-ivory bg-pearl shadow-xl md:h-56 md:w-44">
            {craft ? (
              <Image
                src={craft}
                alt="Hand embroidery detail"
                fill
                sizes="176px"
                className="object-cover"
              />
            ) : (
              <Placeholder className="absolute inset-0" dark />
            )}
          </div>
        </Reveal>
        <Reveal className="pattern-lattice flex items-center bg-emerald-deep px-8 py-16 md:px-16">
          <div className="mx-auto max-w-md text-center md:text-left">
            <p className="eyebrow !text-gold-light">Our Story</p>
            <h2 className="mt-4 font-serif text-3xl font-light uppercase leading-snug tracking-[0.15em] text-ivory md:text-4xl">
              The Art of Timeless Craft
            </h2>
            <div className="my-7 h-px w-16 bg-gold mx-auto md:mx-0" />
            <p className="font-serif text-lg font-light leading-8 text-ivory/85">
              Rooted in the cultural elegance of Calcutta, AUMM celebrates the
              beauty of Indian craftsmanship through thoughtful silhouettes and
              timeless details.
            </p>
            <Link href="/our-story" className="btn-light mt-9">
              Read Our Story <ArrowRight />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* H. Craftsmanship highlights */}
      <section className="border-b border-gold-light/50 bg-ivory">
        <Reveal className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3 md:gap-0">
          {HIGHLIGHTS.map((h, i) => (
            <div
              key={h.title}
              className={`text-center md:px-8 ${
                i > 0 ? "md:border-l md:border-gold-light/70" : ""
              }`}
            >
              <h.icon className="mx-auto h-9 w-9 text-gold" />
              <h3 className="mt-5 text-xs uppercase tracking-luxe text-emerald-deep">
                {h.title}
              </h3>
              <p className="mt-2 font-serif text-base text-ink/65">{h.text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* I. Philosophy */}
      <section className="pattern-lattice bg-emerald-deep py-24 text-center">
        <Reveal className="mx-auto max-w-3xl px-6">
          <p className="eyebrow !text-gold-light">Our Philosophy</p>
          <p className="mt-8 font-serif text-3xl font-light italic leading-snug text-ivory md:text-5xl">
            “Where the quiet grandeur of Calcutta meets the modern woman.”
          </p>
          <div className="gold-rule mt-10" />
        </Reveal>
      </section>

      {/* J. Instagram gallery */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10">
        <Reveal>
          <SectionHeading eyebrow="Follow our journey" title="The Lookbook" />
          {socials.length > 0 && (
            <div className="mt-6 flex justify-center gap-5 text-emerald-deep">
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="transition-colors hover:text-gold-dark"
                >
                  <SocialIcon name={s.key} className="h-5 w-5" />
                </a>
              ))}
            </div>
          )}
        </Reveal>
        <Reveal className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6 md:gap-4">
          {galleryTiles.map((src, i) => {
            const tile = (
              <div className="group relative aspect-square overflow-hidden bg-pearl">
                {src ? (
                  <Image
                    src={src}
                    alt={`AUMM gallery ${i + 1}`}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                ) : (
                  <Placeholder className="absolute inset-0" />
                )}
              </div>
            );
            return instagramUrl ? (
              <a key={i} href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Instagram">
                {tile}
              </a>
            ) : (
              <div key={i}>{tile}</div>
            );
          })}
        </Reveal>
      </section>

      {/* K. Newsletter */}
      <section className="bg-pearl py-20">
        <Reveal>
          <Newsletter />
        </Reveal>
      </section>
    </>
  );
}
