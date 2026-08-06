import type { ShopifyProduct } from "./types";

/**
 * Demo data used whenever the Shopify Storefront API isn't configured
 * (no env vars set) — keeps local dev, previews, and design review fast
 * without requiring a live store connection. Swap in real credentials in
 * `.env.local` and this is bypassed entirely in favor of live data.
 */
export const MOCK_PRODUCT: ShopifyProduct = {
  id: "gid://shopify/Product/mock-baby-warmer",
  handle: "portable-baby-bottle-warmer",
  title: "The Nestwarm™ Portable Baby Bottle Warmer",
  description:
    "A wireless, USB-C rechargeable heating sleeve that holds milk at a steady, feed-safe temperature for hours — no outlet, no cord, no watching the clock.",
  descriptionHtml:
    "<p>A wireless heating sleeve that holds milk at a steady, feed-safe temperature.</p>",
  availableForSale: true,
  totalInventory: 42,
  featuredImage: null,
  images: [],
  priceRange: {
    minVariantPrice: { amount: "59.00", currencyCode: "USD" },
    maxVariantPrice: { amount: "59.00", currencyCode: "USD" },
  },
  compareAtPriceRange: {
    minVariantPrice: { amount: "89.00", currencyCode: "USD" },
    maxVariantPrice: { amount: "89.00", currencyCode: "USD" },
  },
  variants: [
    {
      id: "gid://shopify/ProductVariant/mock-1-warmer",
      title: "Warmer Only",
      availableForSale: true,
      quantityAvailable: 24,
      price: { amount: "59.00", currencyCode: "USD" },
      compareAtPrice: { amount: "89.00", currencyCode: "USD" },
      selectedOptions: [{ name: "Bundle", value: "Warmer Only" }],
      image: null,
    },
    {
      id: "gid://shopify/ProductVariant/mock-2-travel",
      title: "Warmer + Travel Case",
      availableForSale: true,
      quantityAvailable: 31,
      price: { amount: "74.00", currencyCode: "USD" },
      compareAtPrice: { amount: "112.00", currencyCode: "USD" },
      selectedOptions: [{ name: "Bundle", value: "Warmer + Travel Case" }],
      image: null,
    },
    {
      id: "gid://shopify/ProductVariant/mock-3-family",
      title: "Family Bundle (2 Warmers)",
      availableForSale: true,
      quantityAvailable: 12,
      price: { amount: "109.00", currencyCode: "USD" },
      compareAtPrice: { amount: "178.00", currencyCode: "USD" },
      selectedOptions: [{ name: "Bundle", value: "Family Bundle (2 Warmers)" }],
      image: null,
    },
  ],
};
