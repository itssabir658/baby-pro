"use client";

import { motion } from "framer-motion";
import { Headset, Lock, RefreshCcw, ShieldCheck, Truck, Verified } from "lucide-react";
import { Container } from "./ui/Container";
import { trustFeatures } from "@/data/content";

const iconMap = {
  returns: RefreshCcw,
  secure: Lock,
  shipping: Truck,
  warranty: ShieldCheck,
  support: Headset,
  ssl: Verified,
};

export function TrustSection() {
  return (
    <section className="border-y border-ink/8 bg-cream py-16">
      <Container>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {trustFeatures.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-trust shadow-soft">
                  <Icon size={20} strokeWidth={1.7} />
                </div>
                <p className="text-xs font-semibold text-ink sm:text-sm">
                  {item.title}
                </p>
                <p className="mt-1 hidden text-xs text-ink-muted sm:block">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
