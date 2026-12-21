import Link from "next/link";

export type Crumb = { label: string; href?: string };

// Har inner page ke upar: Home / Collections / Festive Edit
export default function Breadcrumbs({
  items,
  tone = "dark",
  className = "",
}: {
  items: Crumb[];
  tone?: "dark" | "light";
  className?: string;
}) {
  const base = tone === "light" ? "text-ivory/70" : "text-ink/50";
  const hover = tone === "light" ? "hover:text-gold-light" : "hover:text-gold-dark";
  const current = tone === "light" ? "text-gold-light" : "text-emerald-deep";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-luxe ${base}`}
      >
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`} className="flex items-center gap-3">
              {c.href && !last ? (
                <Link href={c.href} className={`transition-colors duration-500 ${hover}`}>
                  {c.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={last ? current : ""}>
                  {c.label}
                </span>
              )}
              {!last && <span aria-hidden className="text-gold">·</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
