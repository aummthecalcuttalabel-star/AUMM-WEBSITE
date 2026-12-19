# AUMM Storefront

Next.js 14 (App Router) + Tailwind CSS. Shopify Storefront API se connected. Vercel pe deploy karne ke liye ready.

Shopify me: products, collections, inventory, orders, payments, checkout.
Is code me: poora design, pages aur cart.

## 1. Shopify me token banao

1. Shopify Admin → Settings → Apps and sales channels → Develop apps
2. Create an app → Configure Storefront API scopes me ye tick karo:
   - unauthenticated_read_product_listings
   - unauthenticated_read_product_inventory
   - unauthenticated_read_product_tags
   - unauthenticated_write_checkouts
   - unauthenticated_read_checkouts
3. Install app → API credentials se **Storefront API access token** copy karo

## 2. Local chalao

```bash
npm install
cp .env.example .env.local   # aur apni values bharo
npm run dev
```

http://localhost:3000 pe khulega.

## 3. Vercel pe deploy

1. Code GitHub pe push karo
2. Vercel me "Add New Project" → repo select karo
3. Environment Variables me ye teen daalo:
   - `SHOPIFY_STORE_DOMAIN` (xxxx.myshopify.com)
   - `SHOPIFY_STOREFRONT_ACCESS_TOKEN`
   - `NEXT_PUBLIC_SITE_URL` (https://aummlanel.in)
4. Deploy

## 4. Domain jodo

Vercel project → Settings → Domains → `aummlanel.in` add karo. Vercel jo DNS records dega (A record / CNAME), wo apne domain provider me daal do.

## Shopify me ye setup rakho

- Collections banao (jaise Co-ord Sets, Indo-Western) aur har collection me ek image lagao. Homepage ka "Explore the Collection" aur hero image wahin se aate hain.
- Har product me kam se kam 2 images rakho (doosri image hover pe dikhti hai).
- Products ko "Online Store" ke saath **Headless / Storefront API** wale sales channel pe available rakho.

## Customise karna

| Kya badalna hai | Kahan |
| --- | --- |
| Colors | `tailwind.config.ts` (gold, emerald, ivory) |
| Fonts | `app/layout.tsx` |
| Homepage sections | `app/page.tsx` |
| Hero text | `components/Hero.tsx` |
| Our Story / Contact text | `app/our-story/page.tsx`, `app/contact/page.tsx` |
| Menu links | `components/Header.tsx` (`NAV`) |

## Note

Checkout Shopify ke secure hosted checkout pe hota hai. Customer "Proceed to Checkout" dabate hi wahan jata hai, payment ka koi code aapko nahi likhna.
