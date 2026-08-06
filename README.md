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
components/ui/        Reusable primitives (Button, SectionHeading, ProductPhoto, ...)
context/CartContext.tsx  Cart state — real Shopify cart or local mock cart
lib/shopify.ts        Storefront API client, queries & mutations
lib/product.ts         Live-or-mock product resolver
data/                 Copy content (hero, benefits, showcase, FAQ, reviews)
```

### Section components

A deliberately short page: `Hero`, `ProductShowcase`, `Benefits`,
`Testimonials`, `FAQ`, `CTA`, `Footer` — plus `Header`, `StickyCart`,
`CartDrawer`, `ProductCard`. Design direction is restrained/editorial
(near-monochrome, real product photography, hairline dividers, minimal
motion) rather than the louder gradient/badge-heavy DTC template — no
countdown timers, exit-intent popups, or fake "recently purchased" toasts.

## Imagery

`components/ui/ProductPhoto.tsx` wraps `next/image` around real Shopify
product photography (`product.featuredImage` / `product.images`, pulled
live from the Storefront API). `next.config.mjs` allowlists
`cdn.shopify.com` as a remote image source. If a product has no images
yet, sections fall back to a plain text label rather than a broken image.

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
