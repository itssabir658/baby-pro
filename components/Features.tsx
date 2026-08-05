"use client";

import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { features } from "@/data/content";

export function Features() {
  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Engineered, not assembled"
          title="Every detail, considered."
          description="We obsessed over the parts you'll never see so the parts you do see just work."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary">
                <feature.icon size={22} strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-base font-semibold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {feature.text}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
