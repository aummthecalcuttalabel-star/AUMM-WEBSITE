// Jab Shopify me image na ho, tab ye elegant placeholder dikhta hai.
export default function Placeholder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-pearl via-ivory to-gold-light/40 ${className}`}
    >
      <span className="logo-gold font-serif text-3xl font-light tracking-[0.5em]">
        AUMM
      </span>
    </div>
  );
}
