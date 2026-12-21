import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pattern-lattice bg-emerald-deep px-5 py-32 text-center">
      <p className="eyebrow !text-gold-light">404</p>
      <h1 className="mt-4 font-serif text-5xl font-light text-ivory md:text-6xl">Page not found</h1>
      <p className="mx-auto mt-5 max-w-md font-serif text-lg font-light text-ivory/80">
        The page you are looking for may have moved. Let us take you somewhere beautiful.
      </p>
      <div className="gold-rule my-9" />
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-light">Back to Home</Link>
        <Link href="/collections" className="btn-light">Collections</Link>
      </div>
    </section>
  );
}
