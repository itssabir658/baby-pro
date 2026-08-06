"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ShopifyProduct } from "@/lib/types";
import { formatMoney } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";

export function CTA({ product }: { product: ShopifyProduct }) {
  const variant = product.variants[0];
  const { addItem, isLoading } = useCart();

  if (!variant) return null;

  return (
    <section className="border-t border-ink/8 bg-ink py-24 sm:py-32">
      <Container className="text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl"
        >
          Warmth that keeps up, wherever you go.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mx-auto mt-4 max-w-md text-balance text-white/60"
        >
          Charge it once. Carry it anywhere. 30-day returns if it&apos;s not
          for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="mt-9"
        >
          <Button
            variant="ghost"
            size="lg"
            disabled={isLoading}
            icon={<ArrowRight size={18} />}
            onClick={() => addItem(variant.id, 1, product)}
          >
            {isLoading
              ? "Adding…"
              : `Add to Bag — ${formatMoney(
                  variant.price.amount,
                  variant.price.currencyCode
                )}`}
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
