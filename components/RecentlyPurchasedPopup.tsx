"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const purchases = [
  { name: "Sarah", city: "Austin, TX", time: "2 minutes ago" },
  { name: "James", city: "Denver, CO", time: "6 minutes ago" },
  { name: "Priya", city: "Chicago, IL", time: "11 minutes ago" },
  { name: "Marcus", city: "Brooklyn, NY", time: "17 minutes ago" },
  { name: "Sofia", city: "Miami, FL", time: "24 minutes ago" },
];

/**
 * Recently-purchased social proof toast. Wire to a real order feed
 * (Shopify webhook -> API route) to reflect genuine recent purchases.
 */
export function RecentlyPurchasedPopup() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setVisible(true), 6000);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % purchases.length);
        setVisible(true);
      }, 600);
    }, 7000);
    return () => clearInterval(cycle);
  }, [visible]);

  const purchase = purchases[index];

  return (
    <div className="pointer-events-none fixed bottom-24 left-4 z-30 md:bottom-6">
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20, y: 8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-auto flex max-w-xs items-center gap-3 rounded-2xl border border-ink/10 bg-white px-4 py-3 shadow-card"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-trust-light text-trust-dark">
              <ShieldCheck size={17} />
            </span>
            <p className="text-xs leading-snug text-ink-soft">
              <strong className="text-ink">{purchase.name}</strong> in{" "}
              {purchase.city} just purchased Nestwarm
              <span className="block text-[11px] text-ink-muted">
                {purchase.time}
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
