"use client";

import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { comparisonRows } from "@/data/content";

const columns = [
  { key: "nestwarm", label: "Nestwarm", highlight: true },
  { key: "thermos", label: "Thermos", highlight: false },
  { key: "hotWater", label: "Hot Water", highlight: false },
  { key: "microwave", label: "Microwave", highlight: false },
] as const;

export function Comparison() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why it wins"
          title="See how Nestwarm stacks up."
          description="We put every 'old-school' method side by side. It wasn't close."
        />

        <div className="mt-14 overflow-x-auto rounded-3xl border border-ink/10 shadow-card">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="bg-cream">
                <th className="p-4 text-left font-medium text-ink-muted">
                  &nbsp;
                </th>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={cn(
                      "p-4 text-center font-display text-base font-semibold",
                      col.highlight ? "text-primary" : "text-ink-soft"
                    )}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <motion.tr
                  key={row.feature}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="border-t border-ink/8"
                >
                  <td className="p-4 font-medium text-ink">{row.feature}</td>
                  {columns.map((col) => {
                    const value = row[col.key as keyof typeof row] as boolean;
                    return (
                      <td key={col.key} className="p-4">
                        <div className="flex justify-center">
                          {value ? (
                            <span
                              className={cn(
                                "flex h-7 w-7 items-center justify-center rounded-full",
                                col.highlight
                                  ? "bg-trust text-white"
                                  : "bg-trust-light text-trust-dark"
                              )}
                            >
                              <Check size={15} strokeWidth={3} />
                            </span>
                          ) : (
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/5 text-ink/25">
                              <Minus size={15} strokeWidth={3} />
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
