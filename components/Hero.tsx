import Image from "next/image";
import Link from "next/link";

export default function Hero({ src, alt }: { src: string | null; alt: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-emerald-deep">
      <div className="relative min-h-[600px] md:min-h-[680px]">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[65%_20%]"
          />
        ) : (
          <div className="pattern-lattice absolute inset-0 bg-gradient-to-br from-emerald-deep via-emerald to-emerald-deep">
            <span className="absolute bottom-6 right-8 font-serif text-[9rem] font-light leading-none tracking-[0.2em] text-gold/10 md:text-[16rem]">
              AUMM
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/90 via-emerald-deep/40 to-emerald-deep/10 md:bg-gradient-to-r md:from-emerald-deep/85 md:via-emerald-deep/35 md:to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[600px] max-w-7xl items-end px-6 pb-16 md:min-h-[680px] md:items-center md:px-10 md:pb-0">
          <div className="max-w-lg">
            <p className="fade-up flex items-center gap-4 text-[11px] uppercase tracking-luxe text-gold-light">
              <span className="h-px w-10 bg-gold" />
              The Calcutta Label
            </p>
            <h1 className="fade-up-2 mt-6 font-serif text-5xl font-light leading-[1.08] text-ivory md:text-7xl">
              A New Expression
              <br />
              <em className="italic text-gold-light">of Elegance</em>
            </h1>
            <p className="fade-up-2 mt-6 max-w-sm font-serif text-lg font-light leading-8 text-ivory/90 md:text-xl">
              Timeless Indian craftsmanship, designed for the modern woman.
            </p>
            <div className="fade-up-3 mt-9">
              <Link href="/collections" className="btn-light">
                Explore the Collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
