import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-5xl">Page not found</h1>
      <div className="gold-rule my-8" />
      <Link href="/" className="btn-green">
        Back to Home
      </Link>
    </section>
  );
}
