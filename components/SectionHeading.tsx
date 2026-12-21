export default function SectionHeading({
  eyebrow,
  title,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  light?: boolean;
}) {
  return (
    <div className="text-center">
      {eyebrow && (
        <p className={`eyebrow ${light ? "!text-gold-light" : ""}`}>{eyebrow}</p>
      )}
      <div className="mt-3 flex items-center justify-center gap-4 md:gap-8">
        <span className="h-px w-8 shrink-0 bg-gold/70 md:w-24" />
        <h2
          className={`min-w-0 font-serif text-2xl font-normal uppercase tracking-[0.18em] md:text-3xl md:tracking-[0.22em] ${
            light ? "text-ivory" : "text-emerald-deep"
          }`}
        >
          {title}
        </h2>
        <span className="h-px w-8 shrink-0 bg-gold/70 md:w-24" />
      </div>
    </div>
  );
}
