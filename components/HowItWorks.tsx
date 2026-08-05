"use client";

import { motion } from "framer-motion";
import { Baby, Droplet, MousePointerClick } from "lucide-react";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { howItWorks } from "@/data/content";

const icons = [Droplet, MousePointerClick, Baby];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Ridiculously simple"
          title="Three steps. Ninety seconds. Done."
          description="No apps, no manuals, no learning curve — just warm milk, on demand."
        />

        <div className="relative mt-16 grid gap-10 sm:grid-cols-3">
          <div className="absolute left-0 right-0 top-[42px] hidden h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent sm:block" />

          {howItWorks.map((step, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-[84px] w-[84px] items-center justify-center rounded-full border-4 border-cream bg-white shadow-premium">
                  <Icon size={30} strokeWidth={1.6} className="text-primary" />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-ink-muted">
                  {step.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
