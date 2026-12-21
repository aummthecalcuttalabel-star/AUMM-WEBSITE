# AUMM Storefront

Next.js 14 (App Router) + Tailwind CSS. Shopify Storefront API se connected. Vercel pe deploy karne ke liye ready.

Shopify me: products, collections, inventory, orders, payments, checkout, policies.
Is code me: poora design, pages, cart, wishlist, quick view, search.

## Brand colours

Forest Green `#102F27` · Ivory `#F7F5ED` · Antique Gold `#B49A62` · Warm Beige `#E8E2D5`
(`tailwind.config.ts` me)

## Homepage sections

1. Announcement bar
2. Navigation (New Arrivals, Collections, AUMM logo, Our Story, Contact + Search, Account, Wishlist, Bag)
3. Hero
4. Brand highlights
5. Explore the Collection (Shopify collections se)
6. New Arrivals (Shopify products se: price, colour swatches, wishlist, Quick View, Add to Bag)
7. The Art of Timeless Craft (story)
8. Craftsmanship highlights
9. Philosophy
10. Lookbook gallery
11. Newsletter
12. Footer (Explore, Care, Legal, social icons)

## Inner pages (sab ek design system pe)

New Arrivals · Collections · har Collection page · Product page · Our Story · Contact · Bag · Checkout · Privacy Policy · Terms & Conditions · Shipping & Returns (+ Search, Wishlist, 404).
Sabme same header, footer, colours, fonts, `PageHero` / `PageTitle` / `Breadcrumbs` components.

- **Product page**: Shopify ki asli photos (variant ki photo colour badalne pe dikhti hai), price, Size/Colour, sold-out combos cut dikhte hain, Product Details, Care Instructions, "You May Also Like" (Shopify recommendations).
  Care Instructions ke liye Shopify me product metafield `custom.care_instructions` banao (Storefront API access on). Khali ho to accordion nahi dikhta.
- **Checkout**: `/checkout` sirf review + order note dikhata hai aur **Shopify ke hosted checkout** pe bhejta hai (`cart.checkoutUrl`). Payment/address Shopify pe hi hote hain.
  Checkout page ka rang/logo/font Shopify Admin > Settings > Checkout > Customize se set hota hai (Forest Green `#102F27`, Ivory `#F7F5ED`, Gold `#B49A62`, fonts Cormorant Garamond / Jost).
- **Policies**: text Shopify Admin > Settings > Policies se aata hai. `/policies/shipping-returns` = Shipping policy + Refund policy ek page par. Policy khali ho to "available shortly" dikhta hai.
- **Contact form**: message Shopify ke apne `/contact` form se store email pe aata hai (newsletter jaisa). Password page on ho ya captcha aaye to fail ho sakta hai, tab email/WhatsApp fallback dikhta hai. Email/WhatsApp `.env` se.
- **Banner photos**: `public/images/` me `hero-new-arrivals.jpg`, `hero-collections.jpg`, `hero-story.jpg`, `hero-contact.jpg` rakho. Na ho to Shopify ke product/collection ki photo ya green placeholder.

## 1. Shopify me kya setup karo

**Token:** Shopify Admin → Headless channel → Storefront API → **Public access token**.

**Collections:** homepage ke 4 cards ke liye ye handles banao (jo nahi milenge unki jagah baaki collections aa jayengi):
`festive-edit`, `the-saree-collection`, `the-anarkali-edit`, `signature-embroidery`
Har collection me ek image lagao, aur **Headless** channel pe publish karo.

**Products:** kam se kam 2 photos, price, Size/Colour options. Colour option ka naam `Color` ya `Colour` rakho tabhi swatches dikhenge. **Headless** channel pe publish karo.

**Policies:** Settings → Policies me Privacy Policy aur Terms of Service likho. Footer ke links wahi text dikhate hain.

## 2. Photos lagao (hero, heritage, craft, gallery)

`public/images/` folder me photos is naam se rakho (jpg/png/webp):

| File | Kahan dikhegi |
| --- | --- |
| `hero.jpg` | Homepage ki badi banner |
| `heritage.jpg` | "Art of Timeless Craft" ki Calcutta photo |
| `craft.jpg` | Embroidery close-up (heritage photo ke upar chhoti) |
| `gallery-1.jpg` … `gallery-6.jpg` | Lookbook gallery |

Phir GitHub pe push karo, Vercel apne aap deploy kar dega. Photo na ho to placeholder dikhta hai.

## 3. Local chalao

```bash
npm install
cp .env.example .env.local   # aur apni values bharo
npm run dev
```

## 4. Vercel pe deploy

Environment Variables:

| Name | Value |
| --- | --- |
| `SHOPIFY_STORE_DOMAIN` | `tseizu-tk.myshopify.com` |
| `SHOPIFY_STOREFRONT_ACCESS_TOKEN` | Public access token |
| `NEXT_PUBLIC_SITE_URL` | `https://aummlabel.in` |
| `NEXT_PUBLIC_INSTAGRAM_URL` | (optional) |
| `NEXT_PUBLIC_FACEBOOK_URL` | (optional) |
| `NEXT_PUBLIC_PINTEREST_URL` | (optional) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | (optional, Contact page pe dikhega) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | (optional, country code ke saath, jaise 919XXXXXXXXX) |

Variables badalne ke baad Redeploy karo.

## 5. Customise

| Kya badalna hai | Kahan |
| --- | --- |
| Colours | `tailwind.config.ts` |
| Fonts | `app/layout.tsx` |
| Homepage sections | `app/page.tsx` |
| Hero text | `components/Hero.tsx` |
| Featured collection handles | `app/page.tsx` (`FEATURED_HANDLES`) |
| Menu links | `components/Header.tsx` (`NAV`) |
| Our Story text | `app/our-story/page.tsx` |

## Dhyan rakho

- **Checkout** Shopify ke secure hosted checkout pe hota hai.
- **Account** icon Shopify ke customer account page (`/account`) pe le jata hai.
- **Wishlist** customer ke browser me save hoti hai (login ki zarurat nahi).
- **Newsletter** emails Shopify Customers me `newsletter` tag ke saath aati hain. Store par password page on ho to ye kaam nahi karega, store launch hone ke baad ek baar test karo.
