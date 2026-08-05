"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Truck, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatMoney } from "@/lib/utils";
import { PlaceholderArt } from "./ui/PlaceholderArt";
import { Button } from "./ui/Button";

const FREE_SHIPPING_THRESHOLD = 50;

export function CartDrawer() {
  const { cart, isOpen, closeCart, updateQuantity, isLoading } = useCart();

  const subtotal = parseFloat(cart?.cost.subtotalAmount.amount ?? "0");
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 300 }}
            role="dialog"
            aria-label="Shopping cart"
            aria-modal="true"
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="font-display text-lg font-semibold">
                Your Bag {cart?.totalQuantity ? `(${cart.totalQuantity})` : ""}
              </h2>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-cream hover:text-ink"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free shipping progress */}
            <div className="border-b border-ink/10 bg-cream px-6 py-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-ink-soft">
                <Truck size={14} className="text-trust" />
                {remaining > 0 ? (
                  <span>
                    Add <strong>{formatMoney(remaining)}</strong> more for
                    free shipping
                  </span>
                ) : (
                  <span className="text-trust-dark">
                    You&apos;ve unlocked free shipping! 🎉
                  </span>
                )}
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-primary-400 to-trust"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {!cart || cart.lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag
                    size={40}
                    className="mb-4 text-ink/15"
                    strokeWidth={1.3}
                  />
                  <p className="font-display text-lg font-semibold text-ink">
                    Your bag is empty
                  </p>
                  <p className="mt-1 max-w-[220px] text-sm text-ink-muted">
                    Warm milk is one tap away. Let&apos;s fix that.
                  </p>
                  <Button onClick={closeCart} className="mt-6" size="sm">
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <ul className="space-y-5">
                  {cart.lines.map((line) => (
                    <li key={line.id} className="flex gap-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                        <PlaceholderArt tone="cream" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <p className="text-sm font-semibold text-ink line-clamp-1">
                          {line.merchandise.product.title}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {line.merchandise.title}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-ink/10">
                            <button
                              aria-label="Decrease quantity"
                              disabled={isLoading}
                              onClick={() =>
                                updateQuantity(line.id, line.quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-ink-soft hover:text-primary disabled:opacity-40"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-6 text-center text-xs font-semibold">
                              {line.quantity}
                            </span>
                            <button
                              aria-label="Increase quantity"
                              disabled={isLoading}
                              onClick={() =>
                                updateQuantity(line.id, line.quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-ink-soft hover:text-primary disabled:opacity-40"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-ink">
                            {formatMoney(
                              line.cost.totalAmount.amount,
                              line.cost.totalAmount.currencyCode
                            )}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart && cart.lines.length > 0 && (
              <div className="border-t border-ink/10 px-6 py-5">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-ink-muted">Subtotal</span>
                  <span className="font-display text-lg font-semibold">
                    {formatMoney(
                      cart.cost.subtotalAmount.amount,
                      cart.cost.subtotalAmount.currencyCode
                    )}
                  </span>
                </div>
                <a
                  href={cart.checkoutUrl}
                  className="flex h-14 w-full items-center justify-center rounded-full bg-primary text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Checkout Securely
                </a>
                <p className="mt-3 text-center text-xs text-ink-muted">
                  Free shipping · 30-day returns · Secure checkout
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
