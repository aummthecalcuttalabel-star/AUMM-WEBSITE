// Jab photo na ho, tab ye elegant placeholder dikhta hai (forest + gold, brand ke hisaab se).
export default function Placeholder({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`pattern-lattice flex items-center justify-center ${
        dark
          ? "bg-emerald-deep"
          : "bg-gradient-to-br from-pearl via-ivory to-pearl"
      } ${className}`}
    >
      <span
        className={`font-serif text-3xl font-light tracking-[0.5em] ${
          dark ? "text-gold/70" : "text-gold/80"
        }`}
      >
        AUMM
      </span>
    </div>
  );
}
