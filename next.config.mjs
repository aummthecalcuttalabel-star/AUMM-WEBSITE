import fs from "node:fs";
import path from "node:path";

// public/images me jo photos rakhoge (hero.jpg, heritage.jpg, craft.jpg, gallery-1.jpg ...)
// wo build ke time apne aap detect ho jati hain. Details: public/images/README.txt
function listSiteImages() {
  const out = {};
  try {
    const dir = path.join(process.cwd(), "public", "images");
    for (const file of fs.readdirSync(dir)) {
      const m = file.match(/^(.+)\.(jpe?g|png|webp|avif)$/i);
      if (m) out[m[1].toLowerCase()] = `/images/${file}`;
    }
  } catch {
    /* folder nahi hai to koi baat nahi */
  }
  return out;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com" }],
  },
  env: {
    NEXT_PUBLIC_SITE_IMAGES: JSON.stringify(listSiteImages()),
  },
};

export default nextConfig;
