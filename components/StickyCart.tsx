"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { formatMoney } from "@/lib/utils";
import type { ShopifyProduct } from "@/lib/types";
import { ProductPhoto } from "./ui/ProductPhoto";
import { Button } from "./ui/Button";

export function StickyCart({ product }: { product: ShopifyProduct }) {
  const [visible, setVisible] = useState(false);
  const { addItem, isLoading } = useCart();
  const variant = product.variants[0];
  const image = product.featuredImage ?? product.images[0] ?? null;

  useEffect(() => {
    const hero = document.getElementById("buy");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "-10% 0px 0px 0px" }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!variant) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-background/95 px-4 py-3 backdrop-blur-xl md:px-8"
        >
          <div className="mx-auto flex max-w-6xl items-center gap-4">
            {image && (
              <ProductPhoto
                src={image.url}
                alt={image.altText ?? product.title}
                className="hidden h-11 w-11 shrink-0 rounded-lg sm:block"
                sizes="44px"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">
                {product.title}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-ink">
                  {formatMoney(
                    variant.price.amount,
                    variant.price.currencyCode
                  )}
                </span>
                {variant.compareAtPrice && (
                  <span className="text-xs text-ink-muted line-through">
                    {formatMoney(
                      variant.compareAtPrice.amount,
                      variant.compareAtPrice.currencyCode
                    )}
                  </span>
                )}
              </div>
            </div>
            <Button
              size="sm"
              variant="dark"
              disabled={isLoading}
              onClick={() => addItem(variant.id, 1, product)}
              className="shrink-0"
            >
              {isLoading ? "Adding…" : "Add to Bag"}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
