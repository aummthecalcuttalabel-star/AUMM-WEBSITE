// public/images ki photos (next.config.mjs build ke time list banata hai).
const map: Record<string, string> = (() => {
  try {
    return JSON.parse(process.env.NEXT_PUBLIC_SITE_IMAGES || "{}");
  } catch {
    return {};
  }
})();

export function siteImage(name: string): string | null {
  return map[name] ?? null;
}

export function galleryImages(max = 6): string[] {
  return Object.keys(map)
    .filter((k) => /^gallery-\d+$/.test(k))
    .sort((a, b) => Number(a.split("-")[1]) - Number(b.split("-")[1]))
    .slice(0, max)
    .map((k) => map[k]);
}
