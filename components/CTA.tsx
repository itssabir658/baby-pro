"use client";

import { motion } from "framer-motion";
import { ArrowRight, Flame } from "lucide-react";
import type { ShopifyProduct } from "@/lib/types";
import { formatMoney } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { Countdown } from "./Countdown";
import { TrustBadges } from "./TrustBadges";

export function CTA({ product }: { product: ShopifyProduct }) {
  const variant = product.variants[0];
  const { addItem, isLoading } = useCart();

  if (!variant) return null;

  return (
    <section className="relative overflow-hidden bg-primary py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-black/10 blur-3xl" />
        <div className="absolute inset-0 bg-grain opacity-30" />
      </div>

      <Container className="relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white backdrop-blur-sm"
        >
          <Flame size={13} />
          Selling fast — limited stock
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold leading-tight text-white sm:text-5xl"
        >
          Never Worry About Cold Milk Again.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-4 max-w-lg text-balance text-white/85"
        >
          Join 24,000+ parents who feed on their schedule, not the kitchen&apos;s.
          Backed by a 30-day guarantee — try it, love it, or it&apos;s free.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <Countdown className="justify-center" />
          <p className="text-xs font-medium text-white/70">
            Today&apos;s launch pricing ends at midnight
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <Button
            variant="dark"
            size="lg"
            disabled={isLoading}
            icon={<ArrowRight size={18} />}
            onClick={() => addItem(variant.id, 1, product)}
            className="shadow-2xl"
          >
            {isLoading
              ? "Adding…"
              : `Order Yours Today — ${formatMoney(
                  variant.price.amount,
                  variant.price.currencyCode
                )}`}
          </Button>
          <TrustBadges variant="light" className="justify-center" />
        </motion.div>
      </Container>
    </section>
  );
}
