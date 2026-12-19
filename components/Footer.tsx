import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-28 bg-emerald-deep text-ivory/80">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="text-center">
          <span className="block font-serif text-4xl font-light tracking-[0.5em] text-gold-light">
            AUMM
          </span>
          <span className="mt-2 block text-[10px] uppercase tracking-luxe text-gold-light/70">
            The Calcutta Label
          </span>
          <div className="gold-rule my-10" />
        </div>

        <div className="grid gap-12 text-center text-sm md:grid-cols-3 md:text-left">
          <div>
            <p className="eyebrow !text-gold-light">Explore</p>
            <ul className="mt-5 space-y-3 font-light">
              <li>
                <Link href="/new-arrivals" className="hover:text-gold-light">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-gold-light">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:text-gold-light">
                  Our Story
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-gold-light">Care</p>
            <ul className="mt-5 space-y-3 font-light">
              <li>
                <Link href="/contact" className="hover:text-gold-light">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-gold-light">
                  Your Bag
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-gold-light">Promise</p>
            <p className="mt-5 font-light leading-7">
              Heritage embroidery, thoughtful tailoring, and pieces made to be
              treasured.
            </p>
          </div>
        </div>

        <p className="mt-16 text-center text-[10px] uppercase tracking-luxe text-ivory/40">
          © {new Date().getFullYear()} AUMM. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
