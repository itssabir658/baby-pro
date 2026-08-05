"use client";

import { Check } from "lucide-react";
import { cn, formatMoney, calcDiscount } from "@/lib/utils";
import type { ProductVariant } from "@/lib/types";

export function ProductCard({
  variant,
  selected,
  onSelect,
  badge,
  popular,
}: {
  variant: ProductVariant;
  selected: boolean;
  onSelect: () => void;
  badge?: string;
  popular?: boolean;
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
        "relative flex w-full items-center justify-between gap-4 rounded-2xl border-2 px-4 py-3.5 text-left transition-all duration-200",
        selected
          ? "border-primary bg-primary-50 shadow-glow"
          : "border-ink/10 bg-white hover:border-ink/20"
      )}
    >
      {popular && (
        <span className="absolute -top-3 left-4 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
          Most Popular
        </span>
      )}
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
            selected ? "border-primary bg-primary" : "border-ink/20"
          )}
        >
          {selected && <Check size={12} strokeWidth={3} className="text-white" />}
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">{variant.title}</p>
          {badge && <p className="text-xs text-ink-muted">{badge}</p>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {discount > 0 && (
          <span className="rounded-full bg-trust-light px-2 py-0.5 text-[11px] font-bold text-trust-dark">
            -{discount}%
          </span>
        )}
        <div className="text-right">
          <p className="text-sm font-bold text-ink">
            {formatMoney(variant.price.amount, variant.price.currencyCode)}
          </p>
          {variant.compareAtPrice && (
            <p className="text-xs text-ink-muted line-through">
              {formatMoney(
                variant.compareAtPrice.amount,
                variant.compareAtPrice.currencyCode
              )}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}
