import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTitle from "@/components/PageTitle";
import { getPolicy } from "@/lib/shopify";
import { processPolicyHtml } from "@/lib/policy";

export const revalidate = 300;

type Props = { params: { handle: string } };

// Hamari 3 legal pages. Text Shopify Admin > Settings > Policies se aata hai.
//   privacy-policy   -> Privacy Policy
//   terms-of-service -> Terms of Service
//   shipping-returns -> Shipping policy + Refund policy (dono ek page par)
const PAGES: Record<string, { title: string; subtitle: string; sources: string[] }> = {
  "privacy-policy": {
    title: "Privacy Policy",
    subtitle: "Your privacy is important to us.",
    sources: ["privacy-policy"],
  },
  "terms-of-service": {
    title: "Terms & Conditions",
    subtitle: "By using our website, you agree to these terms.",
    sources: ["terms-of-service"],
  },
  "shipping-returns": {
    title: "Shipping & Returns",
    subtitle: "Reliable shipping and thoughtful returns.",
    sources: ["shipping-policy", "refund-policy"],
  },
  // purane direct links bhi chalte rahenge
  "shipping-policy": {
    title: "Shipping Policy",
    subtitle: "Reliable shipping across India.",
    sources: ["shipping-policy"],
  },
  "refund-policy": {
    title: "Returns & Refunds",
    subtitle: "Thoughtful returns.",
    sources: ["refund-policy"],
  },
};

const NAV = [
  { label: "Privacy Policy", href: "/policies/privacy-policy" },
  { label: "Terms & Conditions", href: "/policies/terms-of-service" },
  { label: "Shipping & Returns", href: "/policies/shipping-returns" },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = PAGES[params.handle];
  return { title: page?.title ?? "Policy", description: page?.subtitle };
}

export default async function PolicyPage({ params }: Props) {
  const page = PAGES[params.handle];
  if (!page) notFound();

  const policies = (await Promise.all(page.sources.map((h) => getPolicy(h)))).filter(
    (p): p is NonNullable<typeof p> => !!p && !!p.body
  );

  // Ek se zyada policy ho (Shipping + Returns) to har ek ka apna heading
  // (tab Shopify ke andar wale headings ek level neeche kar dete hain taaki hierarchy saaf rahe)
  const multi = page.sources.length > 1;
  const combined = policies
    .map((p) =>
      multi
        ? `<h2>${p.title}</h2>${p.body.replace(/<(\/?)h2\b/gi, "<$1h3")}`
        : p.body
    )
    .join("");
  const { html, toc } = processPolicyHtml(combined);
  const tocItems = toc.filter((t) => t.level <= (multi ? 3 : 2));

  return (
    <>
      <PageTitle
        eyebrow="AUMM"
        title={page.title}
        subtitle={page.subtitle}
        crumbs={[{ label: "Home", href: "/" }, { label: page.title }]}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-28 pt-14 md:px-10 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Legal</p>
          <nav aria-label="Policies" className="mt-4 flex flex-wrap gap-x-6 gap-y-3 lg:flex-col lg:gap-3">
            {NAV.map((n) => {
              const current = n.href.endsWith(params.handle);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={current ? "page" : undefined}
                  className={`text-[11px] uppercase tracking-luxe transition-colors duration-500 hover:text-gold-dark ${
                    current ? "text-gold-dark" : "text-emerald-deep"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          {tocItems.length > 2 && (
            <>
              <div className="my-7 hidden h-px w-12 bg-gold lg:block" />
              <p className="eyebrow mt-8 lg:mt-0">On this page</p>
              <ul className="mt-4 hidden space-y-3 text-sm font-light text-ink/65 lg:block">
                {tocItems.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="transition-colors duration-500 hover:text-gold-dark">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>

        <div className="min-w-0 max-w-3xl">
          {html ? (
            <div className="prose-policy" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <div className="border border-gold-light/70 bg-pearl/50 px-8 py-14 text-center">
              <p className="font-serif text-2xl font-light text-ink/70">
                This page will be available shortly.
              </p>
              <p className="mt-3 text-sm font-light text-ink/55">
                For anything in the meantime, please get in touch with us.
              </p>
              <Link href="/contact" className="btn-green mt-8">Contact Us</Link>
            </div>
          )}

          <div className="mt-16 border-t border-gold-light/60 pt-8">
            <a href="#top" className="link-gold">Back to top ↑</a>
          </div>
        </div>
      </section>
    </>
  );
}
