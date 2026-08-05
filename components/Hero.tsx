"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, PlayCircle, ShieldCheck, Sparkles } from "lucide-react";
import type { ShopifyProduct } from "@/lib/types";
import { formatMoney } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { StarRating } from "./ui/StarRating";
import { ProductIllustration } from "./ui/ProductIllustration";
import { TrustBadges } from "./TrustBadges";
import { ProductCard } from "./ProductCard";

export function Hero({ product }: { product: ShopifyProduct }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const { addItem, isLoading } = useCart();

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];

  if (!variant) return null;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream pb-16 pt-32 sm:pb-24 sm:pt-40"
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary-200/40 blur-[100px]" />
        <div className="absolute -right-24 top-40 h-80 w-80 rounded-full bg-trust-light blur-[100px]" />
        <div className="absolute inset-0 bg-grain opacity-40" />
      </div>

      <Container className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        {/* Copy + Buy box */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary-600 backdrop-blur-sm"
          >
            <Sparkles size={13} />
            The #1 Rated Portable Bottle Warmer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl"
          >
            Warm Milk Anywhere.
            <br />
            <span className="text-primary">Happy Baby</span> Anytime.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-ink-soft"
          >
            The pocket-sized warmer that turns a cold bottle into a
            feed-ready one in under 90 seconds — in the car, at 3am, or
            halfway across the world. No outlets. No waiting. No more
            frantic shuffling in the dark.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 flex items-center gap-3"
          >
            <StarRating rating={5} />
            <span className="text-sm font-medium text-ink-soft">
              4.9/5 · Trusted by 24,000+ parents
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            id="buy"
            className="mt-8 rounded-3xl border border-ink/10 bg-white/80 p-5 shadow-card backdrop-blur-sm sm:p-6"
          >
            <div className="mb-4 flex items-baseline gap-3">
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
              <span className="rounded-full bg-trust-light px-2.5 py-1 text-xs font-bold text-trust-dark">
                In Stock
              </span>
            </div>

            <div className="space-y-2.5">
              {product.variants.map((v, i) => (
                <ProductCard
                  key={v.id}
                  variant={v}
                  selected={v.id === variantId}
                  onSelect={() => setVariantId(v.id)}
                  popular={i === 1}
                />
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <div className="flex items-center rounded-full border border-ink/15">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-11 items-center justify-center text-ink-soft hover:text-primary"
                >
                  <Minus size={15} />
                </button>
                <span className="w-8 text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-12 w-11 items-center justify-center text-ink-soft hover:text-primary"
                >
                  <Plus size={15} />
                </button>
              </div>
              <Button
                size="lg"
                className="flex-1"
                disabled={isLoading}
                onClick={() => addItem(variant.id, quantity, product)}
              >
                {isLoading ? "Adding…" : "Shop Now"}
              </Button>
            </div>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-muted">
              <ShieldCheck size={13} className="text-trust" />
              Only 14 left at this price — 63 people viewing right now
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6"
          >
            <TrustBadges variant="dark" />
          </motion.div>
        </div>

        {/* Product visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg"
        >
          <ProductIllustration className="h-full w-full" />

          <a
            href="#demo"
            className="group absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-ink/10 bg-white/90 px-5 py-3 text-sm font-semibold text-ink shadow-card backdrop-blur-md transition-transform hover:scale-105 sm:bottom-6"
          >
            <PlayCircle
              size={20}
              className="text-primary transition-transform group-hover:scale-110"
            />
            Watch Demo
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
