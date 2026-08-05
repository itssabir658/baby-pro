"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, X } from "lucide-react";
import { Button } from "./ui/Button";

const SESSION_KEY = "nestwarm_exit_intent_shown";

/**
 * Exit-intent capture placeholder. Wire the "Claim 10% Off" action to your
 * email capture / discount-code flow (Klaviyo, Shopify discount API, etc).
 */
export function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    function handleMouseLeave(e: MouseEvent) {
      if (e.clientY <= 0) {
        setShow(true);
        sessionStorage.setItem(SESSION_KEY, "1");
      }
    }

    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 8000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShow(false)}
            className="fixed inset-0 z-[90] bg-ink/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Exclusive discount offer"
            className="fixed left-1/2 top-1/2 z-[100] w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-8 text-center shadow-2xl"
          >
            <button
              onClick={() => setShow(false)}
              aria-label="Close offer"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-muted hover:bg-cream"
            >
              <X size={18} />
            </button>

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary">
              <Gift size={26} strokeWidth={1.6} />
            </div>

            {submitted ? (
              <>
                <h3 className="font-display text-xl font-bold text-ink">
                  It&apos;s yours — WELCOME10
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  Use code <strong>WELCOME10</strong> at checkout for 10% off
                  your first Nestwarm.
                </p>
              </>
            ) : (
              <>
                <h3 className="font-display text-xl font-bold text-ink">
                  Wait — take 10% off?
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  Join the Nestwarm family list and we&apos;ll send your discount
                  code right away.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-5 flex flex-col gap-3"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label="Email address"
                    className="h-12 w-full rounded-full border border-ink/15 px-5 text-sm outline-none focus:border-primary"
                  />
                  <Button type="submit" className="w-full">
                    Claim 10% Off
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
