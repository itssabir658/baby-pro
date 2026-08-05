import { getProductByHandle, isShopifyConfigured } from "./shopify";
import { MOCK_PRODUCT } from "./mock-product";
import type { ShopifyProduct } from "./types";

/**
 * Returns the live Shopify product when the Storefront API is configured,
 * otherwise falls back to realistic mock data so the page always renders.
 */
export async function getFeaturedProduct(): Promise<ShopifyProduct> {
  if (isShopifyConfigured) {
    const product = await getProductByHandle();
    if (product) return product;
  }
  return MOCK_PRODUCT;
}
