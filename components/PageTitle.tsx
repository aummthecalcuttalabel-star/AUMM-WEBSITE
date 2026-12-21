import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

// Bina photo wale pages (Bag, Checkout, Policies, Search...) ka heading.
export default function PageTitle({
  eyebrow,
  title,
  subtitle,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}) {
  return (
    <header className="mx-auto max-w-7xl px-5 pt-10 md:px-10 md:pt-14">
      {crumbs && <Breadcrumbs items={crumbs} />}
      <div className="mt-8 text-center">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display mt-3 text-4xl md:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-xl font-serif text-lg font-light leading-8 text-ink/65">
            {subtitle}
          </p>
        )}
        <div className="gold-rule mt-8" />
      </div>
    </header>
  );
}
