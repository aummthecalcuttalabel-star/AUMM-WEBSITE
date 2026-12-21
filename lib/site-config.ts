export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aummlabel.in";

export type SocialKey = "instagram" | "facebook" | "pinterest";

// Sirf wahi dikhte hain jinka link .env / Vercel me set ho.
export const socials: { key: SocialKey; name: string; href: string }[] = (
  [
    { key: "instagram", name: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL },
    { key: "facebook", name: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL },
    { key: "pinterest", name: "Pinterest", href: process.env.NEXT_PUBLIC_PINTEREST_URL },
  ] as { key: SocialKey; name: string; href?: string }[]
).filter((s): s is { key: SocialKey; name: string; href: string } => !!s.href);

export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/[^\d]/g, ""),
};

export const instagramUrl = socials.find((s) => s.key === "instagram")?.href;
