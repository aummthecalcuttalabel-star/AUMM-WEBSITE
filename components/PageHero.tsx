import Image from "next/image";
import Link from "next/link";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

// Inner pages ka editorial banner: photo + forest-green gradient + serif title.
// Photo na ho to forest-green lattice dikhta hai (kuch fake nahi dikhta).
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  src,
  alt = "",
  cta,
  crumbs,
  focal = "70% 25%",
  size = "md",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  src?: string | null;
  alt?: string;
  cta?: { label: string; href: string };
  crumbs?: Crumb[];
  focal?: string;
  size?: "sm" | "md" | "lg";
}) {
  const h =
    size === "lg"
      ? "min-h-[460px] md:min-h-[560px]"
      : size === "sm"
      ? "min-h-[280px] md:min-h-[340px]"
      : "min-h-[360px] md:min-h-[440px]";

  return (
    <section className="relative isolate overflow-hidden bg-emerald-deep">
      <div className={`relative ${h}`}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: focal }}
          />
        ) : (
          <div className="pattern-lattice absolute inset-0 bg-gradient-to-br from-emerald-deep via-emerald to-emerald-deep">
            <span className="absolute -bottom-4 right-6 select-none font-serif text-[8rem] font-light leading-none tracking-[0.2em] text-gold/10 md:text-[14rem]">
              AUMM
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/90 via-emerald-deep/45 to-emerald-deep/10 md:bg-gradient-to-r md:from-emerald-deep/90 md:via-emerald-deep/45 md:to-transparent" />

        <div
          className={`relative z-10 mx-auto flex max-w-7xl flex-col justify-end px-6 pb-12 pt-8 md:justify-center md:px-10 md:pb-0 md:pt-0 ${h}`}
        >
          {crumbs && (
            <Breadcrumbs
              items={crumbs}
              tone="light"
              className="fade-up absolute left-6 top-6 md:left-10"
            />
          )}
          <div className="max-w-lg">
            {eyebrow && (
              <p className="fade-up flex items-center gap-4 text-[11px] uppercase tracking-luxe text-gold-light">
                <span className="h-px w-10 bg-gold" />
                {eyebrow}
              </p>
            )}
            <h1 className="fade-up-2 mt-5 font-serif text-5xl font-light leading-[1.08] text-ivory md:text-6xl">
              {title}
            </h1>
            {subtitle && (
              <p className="fade-up-2 mt-5 max-w-sm font-serif text-lg font-light leading-8 text-ivory/90 md:text-xl">
                {subtitle}
              </p>
            )}
            {cta && (
              <div className="fade-up-3 mt-8">
                <Link href={cta.href} className="btn-light !px-8 !py-3.5">
                  {cta.label}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* patli gold line, banner aur content ke beech */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gold/60" />
    </section>
  );
}
