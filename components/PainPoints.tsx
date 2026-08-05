"use client";

import { motion } from "framer-motion";
import { CloudRain, Frown, Luggage, PlaneTakeoff, Timer, Waves } from "lucide-react";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { painPoints } from "@/data/content";

const icons = [Waves, Frown, PlaneTakeoff, CloudRain, Timer, Luggage];

export function PainPoints() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Sound familiar?"
          title="Every parent knows this feeling."
          description="Feeding time shouldn't be the hardest part of your day. But between cold bottles, crying, and clumsy workarounds — it usually is."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {painPoints.map((point, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group rounded-3xl border border-ink/10 bg-cream/60 p-6 transition-colors hover:bg-cream"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-ink/60 shadow-soft transition-colors group-hover:text-primary">
                  <Icon size={22} strokeWidth={1.6} />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {point.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
