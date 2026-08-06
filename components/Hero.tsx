"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, ShieldCheck, Star } from "lucide-react";
import type { ShopifyProduct } from "@/lib/types";
import { formatMoney } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { ProductPhoto } from "./ui/ProductPhoto";
import { ProductCard } from "./ProductCard";
import { hero, trustLine } from "@/data/content";

export function Hero({ product }: { product: ShopifyProduct }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [showAllVariants, setShowAllVariants] = useState(false);
  const { addItem, isLoading } = useCart();

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const image = product.featuredImage ?? product.images[0] ?? null;

  if (!variant) return null;

  return (
    <section id="top" className="relative pb-16 pt-32 sm:pb-24 sm:pt-40">
      <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Copy + Buy box */}
        <div className="lg:pt-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-balance font-display text-[2.75rem] font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-md text-balance text-lg leading-relaxed text-ink-soft"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 flex items-center gap-2 text-sm text-ink-soft"
          >
            <span className="flex items-center gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-primary" />
              ))}
            </span>
            <span>
              {trustLine.rating} rating · {trustLine.count} customers
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            id="buy"
            className="mt-10 max-w-md border-t border-ink/10 pt-8"
          >
            <div className="mb-5 flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-ink">
                {formatMoney(variant.price.amount, variant.price.currencyCode)}
              </span>
              {variant.compareAtPrice && (
                <span className="text-base text-ink-muted line-through">
                  {formatMoney(
                    variant.compareAtPrice.amount,
                    variant.compareAtPrice.currencyCode
                  )}
                </span>
              )}
            </div>

            <div>
              {(showAllVariants
                ? product.variants
                : product.variants.slice(0, 1)
              ).map((v) => (
                <ProductCard
                  key={v.id}
                  variant={v}
                  selected={v.id === variantId}
                  onSelect={() => setVariantId(v.id)}
                />
              ))}
              {product.variants.length > 1 && !showAllVariants && (
                <button
                  onClick={() => setShowAllVariants(true)}
                  className="border-b border-ink/10 py-3.5 text-left text-sm font-medium text-ink-muted underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
                >
                  {product.variants.length - 1} more option
                  {product.variants.length > 2 ? "s" : ""}
                </button>
              )}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-full border border-ink/15">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-11 items-center justify-center text-ink-soft hover:text-ink"
                >
                  <Minus size={15} />
                </button>
                <span className="w-8 text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-12 w-11 items-center justify-center text-ink-soft hover:text-ink"
                >
                  <Plus size={15} />
                </button>
              </div>
              <Button
                size="lg"
                variant="dark"
                className="flex-1"
                disabled={isLoading}
                onClick={() => addItem(variant.id, quantity, product)}
              >
                {isLoading ? "Adding…" : "Add to Bag"}
              </Button>
            </div>

            <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-muted">
              <ShieldCheck size={13} />
              {trustLine.guarantee} · ships in 24 hours
            </p>
          </motion.div>
        </div>

        {/* Product photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream lg:aspect-[3/4]"
        >
          {image ? (
            <ProductPhoto
              src={image.url}
              alt={image.altText ?? product.title}
              className="h-full w-full"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-ink-muted">
              {product.title}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
