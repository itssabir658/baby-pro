# Nestwarm — Portable Baby Bottle Warmer Landing Page

A premium, high-converting one-product DTC landing page built with Next.js
App Router, TypeScript, Tailwind CSS, Framer Motion, and the Shopify
Storefront API.

## Stack

- **Next.js 14** (App Router, Server Components)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** for micro-interactions & scroll animations
- **Shopify Storefront API** (GraphQL) for product + cart data
- Optimized for **Vercel** deployment

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The page runs out of the box with realistic mock product data — no
Shopify store required to preview the design. Connect a real store by
filling in `.env.local`:

```bash
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_TOKEN=your-storefront-api-token
NEXT_PUBLIC_SHOPIFY_PRODUCT_HANDLE=portable-baby-bottle-warmer
```

Create the Storefront API token in **Shopify Admin → Settings → Apps and
sales channels → Develop apps → Create an app → Configure Storefront API
scopes** (needs `unauthenticated_read_product_listings` and
`unauthenticated_write_checkouts` / cart scopes). It's safe to expose this
token client-side — that's what the Storefront API is designed for.

Once configured, `lib/shopify.ts` fetches the live product (price,
variants, inventory, images) and the cart context talks directly to the
Storefront Cart API for add/update/remove + a real `checkoutUrl`.

## Project structure

```
app/                 App Router pages, layout, SEO (sitemap, robots, metadata, JSON-LD)
components/           All page sections & UI (see list below)
components/ui/        Reusable primitives (Button, SectionHeading, PlaceholderArt, ...)
context/CartContext.tsx  Cart state — real Shopify cart or local mock cart
lib/shopify.ts        Storefront API client, queries & mutations
lib/product.ts         Live-or-mock product resolver
data/                 Copy content (features, FAQ, reviews, comparison, etc.)
```

### Section components

`Hero`, `PainPoints`, `Solution`, `HowItWorks`, `Features`, `Benefits`,
`Comparison`, `Gallery`, `ProductDemo`, `Testimonials`, `TrustSection`,
`FAQ`, `CTA`, `Footer` — plus `Header`, `StickyCart`, `CartDrawer`,
`ProductCard`, `Countdown`, `TrustBadges`, `ExitIntentPopup`,
`RecentlyPurchasedPopup`.

## Imagery

Product photography is stubbed with an art-directed `ProductIllustration`
(abstract SVG render of the device) and `PlaceholderArt` (gradient
lifestyle tiles) so the layout ships pixel-accurate without stock photos.
Swap these for real photography / Shopify CDN images — the aspect ratios
and rounding live on the parent containers, so it's a drop-in `<Image>`
replacement wherever `PlaceholderArt` or `ProductIllustration` is used.

## Performance & SEO

- Server-rendered product data, streamed sections, `next/font` for
  self-hosted fonts, `prefers-reduced-motion` respected.
- `Product` + `FAQPage` JSON-LD structured data in `app/layout.tsx`.
- OpenGraph / Twitter card metadata, `sitemap.ts`, `robots.ts`.

## Deploying to Vercel

```bash
vercel
```

Set the same environment variables from `.env.example` in your Vercel
project settings.
