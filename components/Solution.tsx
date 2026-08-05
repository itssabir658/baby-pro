"use client";

import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { ProductIllustration } from "./ui/ProductIllustration";
import { solutionPoints } from "@/data/content";

export function Solution() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
      </div>

      <Container className="relative grid items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="order-2 mx-auto aspect-square w-full max-w-md lg:order-1"
        >
          <ProductIllustration className="h-full w-full" glow={false} />
        </motion.div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            align="left"
            light
            eyebrow="Meet Nestwarm"
            title="One small device. Every feeding problem, solved."
            description="We engineered Nestwarm to disappear into your routine — so warm, safe milk is simply always there, wherever life takes you."
            className="mx-0"
          />

          <div className="mt-10 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {solutionPoints.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-primary-200">
                  <item.icon size={19} strokeWidth={1.7} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-white/60">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
