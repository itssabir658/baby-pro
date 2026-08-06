"use client";

import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { benefits } from "@/data/content";

export function Benefits() {
  return (
    <section className="border-t border-ink/8 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why it works"
          title="No cords. No guessing. No cold bottles."
          className="max-w-2xl"
        />

        <div className="mt-14 divide-y divide-ink/10 border-t border-ink/10">
          {benefits.map((b, i) => (
            <motion.div
              key={b.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="grid gap-2 py-8 sm:grid-cols-[80px_1fr] sm:gap-8"
            >
              <span className="font-display text-2xl font-semibold text-ink/25">
                {b.n}
              </span>
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                  {b.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
                  {b.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
