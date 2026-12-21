// Shopify policy HTML (Admin > Settings > Policies) me headings pe id lagata hai aur
// "On this page" ki list banata hai. Text Shopify ka hi rehta hai, kuch add/badla nahi jaata.

export type TocItem = { id: string; text: string; level: number };

const strip = (s: string) =>
  s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

export function processPolicyHtml(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();

  const out = html.replace(
    /<h([1-4])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_m, lvl: string, attrs: string, inner: string) => {
      const text = strip(inner);
      if (!text) return _m;
      let id =
        text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) ||
        "section";
      let n = 2;
      const base = id;
      while (used.has(id)) id = `${base}-${n++}`;
      used.add(id);
      toc.push({ id, text, level: Number(lvl) });
      const cleanAttrs = attrs.replace(/\sid="[^"]*"/i, "");
      return `<h${lvl}${cleanAttrs} id="${id}">${inner}</h${lvl}>`;
    }
  );
  return { html: out, toc };
}
