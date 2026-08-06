"use client";

import { cn, formatMoney, formatVariantLabel, calcDiscount } from "@/lib/utils";
import type { ProductVariant } from "@/lib/types";

export function ProductCard({
  variant,
  selected,
  onSelect,
}: {
  variant: ProductVariant;
  selected: boolean;
  onSelect: () => void;
}) {
  const discount = calcDiscount(
    variant.price.amount,
    variant.compareAtPrice?.amount ?? null
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex w-full items-center justify-between gap-4 border-b border-ink/10 py-3.5 text-left transition-colors last:border-b-0",
        selected ? "text-ink" : "text-ink-muted hover:text-ink"
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
            selected ? "border-ink" : "border-ink/25"
          )}
        >
          {selected && <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
        </span>
        <span className="text-sm font-medium">
          {formatVariantLabel(variant.title)}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-2 text-sm">
        {discount > 0 && (
          <span className="text-xs font-semibold text-primary">
            −{discount}%
          </span>
        )}
        <span className={cn("font-semibold", selected ? "text-ink" : "")}>
          {formatMoney(variant.price.amount, variant.price.currencyCode)}
        </span>
        {variant.compareAtPrice && (
          <span className="text-ink-muted/70 line-through">
            {formatMoney(
              variant.compareAtPrice.amount,
              variant.compareAtPrice.currencyCode
            )}
          </span>
        )}
      </div>
    </button>
  );
}
