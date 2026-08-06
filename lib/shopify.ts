import type { ShopifyCart, ShopifyProduct } from "./types";

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_TOKEN;
const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION || "2024-07";

export const SHOPIFY_PRODUCT_HANDLE =
  process.env.NEXT_PUBLIC_SHOPIFY_PRODUCT_HANDLE ||
  "portable-wireless-rechargeable-baby-bottle-warmer-usb-charging-and-heating-bag-portable-constant-temperature-milk-warmer-universal-bottle-insulation-sleeve";

export const isShopifyConfigured = Boolean(domain && token);

const endpoint = domain
  ? `https://${domain}/api/${apiVersion}/graphql.json`
  : "";

/**
 * Thin wrapper around the Shopify Storefront GraphQL API.
 * Falls back gracefully (throws) when env vars are missing so callers
 * can serve mock data during local development / preview builds.
 */
export async function shopifyFetch<T>({
  query,
  variables,
  revalidate = 60,
}: {
  query: string;
  variables?: Record<string, unknown>;
  revalidate?: number | false;
}): Promise<T> {
  if (!isShopifyConfigured) {
    throw new Error("Shopify Storefront API is not configured.");
  }

  // Next.js's fetch cache accepts either `cache` or `next.revalidate`, never
  // both — passing both throws a build-time warning and produces undefined
  // caching behavior. `revalidate: false` means "don't cache" (mutations),
  // any number means "cache with ISR".
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token as string,
    },
    body: JSON.stringify({ query, variables }),
    ...(revalidate === false
      ? { cache: "no-store" as RequestCache }
      : { next: { revalidate } }),
  });

  const json = await res.json();

  if (json.errors) {
    throw new Error(
      json.errors.map((e: { message: string }) => e.message).join("\n")
    );
  }

  return json.data as T;
}

/* -------------------------------------------------------------------- */
/*  Fragments & Queries                                                  */
/* -------------------------------------------------------------------- */

const MONEY_FRAGMENT = /* GraphQL */ `
  fragment MoneyFragment on MoneyV2 {
    amount
    currencyCode
  }
`;

const IMAGE_FRAGMENT = /* GraphQL */ `
  fragment ImageFragment on Image {
    id
    url
    altText
    width
    height
  }
`;

const PRODUCT_FRAGMENT = /* GraphQL */ `
  ${MONEY_FRAGMENT}
  ${IMAGE_FRAGMENT}
  fragment ProductFragment on Product {
    id
    handle
    title
    description
    descriptionHtml
    availableForSale
    featuredImage {
      ...ImageFragment
    }
    images(first: 12) {
      edges {
        node {
          ...ImageFragment
        }
      }
    }
    priceRange {
      minVariantPrice {
        ...MoneyFragment
      }
      maxVariantPrice {
        ...MoneyFragment
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        ...MoneyFragment
      }
      maxVariantPrice {
        ...MoneyFragment
      }
    }
    variants(first: 25) {
      edges {
        node {
          id
          title
          availableForSale
          price {
            ...MoneyFragment
          }
          compareAtPrice {
            ...MoneyFragment
          }
          selectedOptions {
            name
            value
          }
          image {
            ...ImageFragment
          }
        }
      }
    }
  }
`;

const GET_PRODUCT_BY_HANDLE = /* GraphQL */ `
  ${PRODUCT_FRAGMENT}
  query ProductByHandle($handle: String!) {
    product(handle: $handle) {
      ...ProductFragment
    }
  }
`;

const CART_FRAGMENT = /* GraphQL */ `
  ${MONEY_FRAGMENT}
  ${IMAGE_FRAGMENT}
  fragment CartFragment on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        ...MoneyFragment
      }
      totalAmount {
        ...MoneyFragment
      }
    }
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          cost {
            totalAmount {
              ...MoneyFragment
            }
          }
          merchandise {
            ... on ProductVariant {
              id
              title
              price {
                ...MoneyFragment
              }
              compareAtPrice {
                ...MoneyFragment
              }
              product {
                title
                handle
                featuredImage {
                  ...ImageFragment
                }
              }
            }
          }
        }
      }
    }
  }
`;

const CREATE_CART_MUTATION = /* GraphQL */ `
  ${CART_FRAGMENT}
  mutation CartCreate($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart {
        ...CartFragment
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const ADD_LINES_MUTATION = /* GraphQL */ `
  ${CART_FRAGMENT}
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFragment
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const UPDATE_LINES_MUTATION = /* GraphQL */ `
  ${CART_FRAGMENT}
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFragment
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const REMOVE_LINES_MUTATION = /* GraphQL */ `
  ${CART_FRAGMENT}
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        ...CartFragment
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const GET_CART_QUERY = /* GraphQL */ `
  ${CART_FRAGMENT}
  query GetCart($cartId: ID!) {
    cart(id: $cartId) {
      ...CartFragment
    }
  }
`;

/* -------------------------------------------------------------------- */
/*  Normalizers                                                          */
/* -------------------------------------------------------------------- */

function edgesToNodes<T>(connection?: { edges: { node: T }[] }): T[] {
  return connection?.edges?.map((e) => e.node) ?? [];
}

function normalizeProduct(product: any): ShopifyProduct {
  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    description: product.description,
    descriptionHtml: product.descriptionHtml,
    availableForSale: product.availableForSale,
    // Not requested in PRODUCT_FRAGMENT — the Headless app's Storefront API
    // permissions don't include unauthenticated_read_product_inventory, and
    // nothing in the UI reads this field. Grant that scope in Shopify Admin
    // and add the field back to the query if inventory data is needed later.
    totalInventory: null,
    featuredImage: product.featuredImage ?? null,
    images: edgesToNodes(product.images),
    priceRange: product.priceRange,
    compareAtPriceRange: product.compareAtPriceRange ?? null,
    variants: edgesToNodes(product.variants),
  };
}

function normalizeCart(cart: any): ShopifyCart {
  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    totalQuantity: cart.totalQuantity,
    cost: cart.cost,
    lines: edgesToNodes(cart.lines),
  };
}

/* -------------------------------------------------------------------- */
/*  Public API                                                           */
/* -------------------------------------------------------------------- */

export async function getProductByHandle(
  handle: string = SHOPIFY_PRODUCT_HANDLE
): Promise<ShopifyProduct | null> {
  if (!isShopifyConfigured) return null;

  try {
    const data = await shopifyFetch<{ product: unknown }>({
      query: GET_PRODUCT_BY_HANDLE,
      variables: { handle },
      revalidate: 120,
    });
    if (!data.product) {
      console.warn(
        `[shopify] No product found for handle "${handle}" on ${domain} — check NEXT_PUBLIC_SHOPIFY_PRODUCT_HANDLE and that the product is published to the Headless sales channel. Falling back to mock data.`
      );
      return null;
    }
    return normalizeProduct(data.product);
  } catch (err) {
    console.error("[shopify] getProductByHandle failed", err);
    return null;
  }
}

export async function createCart(
  variantId: string,
  quantity = 1
): Promise<ShopifyCart | null> {
  if (!isShopifyConfigured) return null;
  const data = await shopifyFetch<{
    cartCreate: { cart: unknown; userErrors: { message: string }[] };
  }>({
    query: CREATE_CART_MUTATION,
    variables: { lines: [{ merchandiseId: variantId, quantity }] },
    revalidate: false,
  });
  if (data.cartCreate.userErrors?.length) {
    throw new Error(data.cartCreate.userErrors[0].message);
  }
  return data.cartCreate.cart ? normalizeCart(data.cartCreate.cart) : null;
}

export async function addCartLines(
  cartId: string,
  variantId: string,
  quantity = 1
): Promise<ShopifyCart | null> {
  if (!isShopifyConfigured) return null;
  const data = await shopifyFetch<{
    cartLinesAdd: { cart: unknown; userErrors: { message: string }[] };
  }>({
    query: ADD_LINES_MUTATION,
    variables: {
      cartId,
      lines: [{ merchandiseId: variantId, quantity }],
    },
    revalidate: false,
  });
  if (data.cartLinesAdd.userErrors?.length) {
    throw new Error(data.cartLinesAdd.userErrors[0].message);
  }
  return data.cartLinesAdd.cart ? normalizeCart(data.cartLinesAdd.cart) : null;
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<ShopifyCart | null> {
  if (!isShopifyConfigured) return null;
  const data = await shopifyFetch<{
    cartLinesUpdate: { cart: unknown; userErrors: { message: string }[] };
  }>({
    query: UPDATE_LINES_MUTATION,
    variables: { cartId, lines: [{ id: lineId, quantity }] },
    revalidate: false,
  });
  if (data.cartLinesUpdate.userErrors?.length) {
    throw new Error(data.cartLinesUpdate.userErrors[0].message);
  }
  return data.cartLinesUpdate.cart
    ? normalizeCart(data.cartLinesUpdate.cart)
    : null;
}

export async function removeCartLine(
  cartId: string,
  lineId: string
): Promise<ShopifyCart | null> {
  if (!isShopifyConfigured) return null;
  const data = await shopifyFetch<{
    cartLinesRemove: { cart: unknown; userErrors: { message: string }[] };
  }>({
    query: REMOVE_LINES_MUTATION,
    variables: { cartId, lineIds: [lineId] },
    revalidate: false,
  });
  if (data.cartLinesRemove.userErrors?.length) {
    throw new Error(data.cartLinesRemove.userErrors[0].message);
  }
  return data.cartLinesRemove.cart
    ? normalizeCart(data.cartLinesRemove.cart)
    : null;
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  if (!isShopifyConfigured) return null;
  const data = await shopifyFetch<{ cart: unknown }>({
    query: GET_CART_QUERY,
    variables: { cartId },
    revalidate: false,
  });
  return data.cart ? normalizeCart(data.cart) : null;
}
