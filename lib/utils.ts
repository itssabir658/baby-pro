import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(amount: string | number, currencyCode = "USD") {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function calcDiscount(price: string, compareAt: string | null) {
  if (!compareAt) return 0;
  const p = parseFloat(price);
  const c = parseFloat(compareAt);
  if (!c || c <= p) return 0;
  return Math.round(((c - p) / c) * 100);
}

/**
 * Cleans up raw Shopify variant titles for display. Real catalog data can
 * carry awkward supplier-style option names (mixed case, missing spaces,
 * abbreviations) — this maps the known ones to something presentable and
 * falls back to a light auto-clean for anything unmapped, rather than
 * inventing product details that aren't in the catalog.
 */
const VARIANT_LABEL_OVERRIDES: Record<string, string> = {
  "digital display 6speed temper": "Digital Display, 6-Speed",
  set: "Starter Set",
  set1: "Deluxe Set",
  "with cleaning brush set": "With Cleaning Brush",
};

export function formatVariantLabel(rawTitle: string): string {
  const key = rawTitle.trim().toLowerCase();
  if (VARIANT_LABEL_OVERRIDES[key]) return VARIANT_LABEL_OVERRIDES[key];
  return rawTitle
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
