import type { ProductOption } from "@/lib/shopify";

// Shopify me swatch colour set ho to wahi use hota hai, warna common colour names.
const NAMED: Record<string, string> = {
  ivory: "#F4EFE1",
  cream: "#F2EBD9",
  white: "#FFFFFF",
  "off white": "#F5F1E6",
  beige: "#D9C8A9",
  nude: "#D8BFA6",
  champagne: "#E3D2A8",
  gold: "#B49A62",
  golden: "#B49A62",
  silver: "#C5C7C9",
  grey: "#8E9093",
  gray: "#8E9093",
  black: "#1C1B18",
  brown: "#6B4A36",
  tan: "#B89367",
  rust: "#A4532F",
  orange: "#D9772B",
  mustard: "#C99A2E",
  yellow: "#E3C451",
  green: "#2F6B52",
  emerald: "#1E5A46",
  "emerald green": "#1E5A46",
  forest: "#102F27",
  sage: "#9CAF9A",
  olive: "#6B6F3A",
  mint: "#BFDCCB",
  teal: "#2C7A7B",
  blue: "#2F5D8C",
  navy: "#1F2A4A",
  sky: "#9CC3E0",
  purple: "#6B3E7A",
  plum: "#5B2A4A",
  wine: "#6E1F33",
  maroon: "#6E1F2B",
  red: "#A3242E",
  pink: "#E4A3B4",
  blush: "#E9C3C0",
  rose: "#D88A9C",
  peach: "#F2BFA0",
  lavender: "#BFB1D8",
};

export function resolveColor(name: string, swatch?: string | null) {
  return swatch || NAMED[name.trim().toLowerCase()] || null;
}

export default function Swatches({
  options,
  max = 5,
}: {
  options: ProductOption[];
  max?: number;
}) {
  const colorOption = options.find((o) => /^colou?rs?$/i.test(o.name.trim()));
  if (!colorOption || colorOption.values.length < 2) return <div className="h-4" />;

  const items = colorOption.values.map((v) => ({
    name: v,
    color: resolveColor(
      v,
      colorOption.optionValues?.find((ov) => ov.name === v)?.swatch?.color
    ),
  }));
  const shown = items.slice(0, max);
  const extra = items.length - shown.length;

  return (
    <div className="flex h-4 items-center gap-1.5" aria-label="Available colours">
      {shown.map((c) => (
        <span
          key={c.name}
          title={c.name}
          className="h-3.5 w-3.5 rounded-full border border-gold/50"
          style={{ background: c.color ?? "#E8E2D5" }}
        />
      ))}
      {extra > 0 && <span className="text-[10px] text-ink/50">+{extra}</span>}
    </div>
  );
}
