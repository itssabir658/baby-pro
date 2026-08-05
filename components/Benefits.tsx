"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { ProductIllustration } from "./ui/ProductIllustration";
import { benefits } from "@/data/content";

export function Benefits() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-cream to-white py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Beyond the specs"
            title="This isn't about a warmer. It's about your nights back."
            className="mx-0"
          />

          <ul className="mt-10 space-y-4">
            {benefits.map((benefit, i) => (
              <motion.li
                key={benefit.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="flex gap-3 rounded-2xl border border-white bg-white/60 p-4 shadow-soft backdrop-blur-sm"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-trust text-white">
                  <Check size={14} strokeWidth={3} />
                </span>
                <div>
                  <p className="font-semibold text-ink">{benefit.title}</p>
                  <p className="text-sm text-ink-muted">{benefit.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto aspect-square w-full max-w-md"
        >
          <ProductIllustration className="h-full w-full" />
        </motion.div>
      </Container>
    </section>
  );
}
