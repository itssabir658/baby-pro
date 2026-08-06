"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { label: "Product", href: "#showcase" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { totalQuantity, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled ? "border-b border-ink/8 bg-background/90 backdrop-blur-md" : ""
      )}
    >
      <div className="container flex h-[68px] items-center justify-between">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-ink"
        >
          nestwarm
        </a>

        <nav
          className="hidden items-center gap-9 md:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={openCart}
            aria-label={`Open cart, ${totalQuantity} items`}
            className="relative flex h-10 w-10 items-center justify-center text-ink transition-opacity hover:opacity-60"
          >
            <ShoppingBag size={19} strokeWidth={1.6} />
            {totalQuantity > 0 && (
              <span className="absolute right-0 top-0 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                {totalQuantity}
              </span>
            )}
          </button>
          <a
            href="#buy"
            className="hidden h-10 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-opacity hover:opacity-85 sm:inline-flex"
          >
            Shop Now
          </a>
        </div>
      </div>
    </motion.header>
  );
}
