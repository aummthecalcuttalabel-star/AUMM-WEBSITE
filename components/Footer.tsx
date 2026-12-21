import Link from "next/link";
import { socials } from "@/lib/site-config";
import { SocialIcon } from "./icons";

const col = "mt-5 space-y-3 text-sm font-light";
const link = "transition-colors hover:text-gold-light";

export default function Footer() {
  return (
    <footer className="pattern-lattice bg-emerald-deep text-ivory/80">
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

        <div className="grid gap-12 text-center sm:grid-cols-2 md:text-left lg:grid-cols-4">
          <div>
            <p className="eyebrow !text-gold-light">Explore</p>
            <ul className={col}>
              <li><Link href="/new-arrivals" className={link}>New Arrivals</Link></li>
              <li><Link href="/collections" className={link}>Collections</Link></li>
              <li><Link href="/our-story" className={link}>Our Story</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-gold-light">Care</p>
            <ul className={col}>
              <li><Link href="/contact" className={link}>Contact Us</Link></li>
              <li><Link href="/cart" className={link}>Your Bag</Link></li>
              <li><Link href="/wishlist" className={link}>Wishlist</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-gold-light">Legal</p>
            <ul className={col}>
              <li><Link href="/policies/privacy-policy" className={link}>Privacy Policy</Link></li>
              <li><Link href="/policies/terms-of-service" className={link}>Terms &amp; Conditions</Link></li>
              <li><Link href="/policies/shipping-returns" className={link}>Shipping &amp; Returns</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-gold-light">Our Promise</p>
            <p className="mt-5 text-sm font-light leading-7">
              Heritage embroidery, thoughtful tailoring, and pieces made to be
              treasured.
            </p>
            {socials.length > 0 && (
              <div className="mt-6 flex justify-center gap-4 md:justify-start">
                {socials.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="text-gold-light transition-colors hover:text-ivory"
                  >
                    <SocialIcon name={s.key} className="h-5 w-5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <p className="mt-16 text-center text-[10px] uppercase tracking-luxe text-ivory/40">
          © {new Date().getFullYear()} AUMM · The Calcutta Label. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
