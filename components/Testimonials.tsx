"use client";

import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { StarRating } from "./ui/StarRating";
import { reviews } from "@/data/reviews";
import { trustLine } from "@/data/content";

export function Testimonials() {
  const shown = reviews.slice(0, 3);

  return (
    <section id="reviews" className="border-t border-ink/8 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={`${trustLine.rating} rating · ${trustLine.count} customers`}
          title="What parents actually notice."
          className="max-w-2xl"
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
          {shown.map((review, i) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col bg-background p-7"
            >
              <StarRating rating={review.rating} size={14} />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-soft">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-2.5 border-t border-ink/10 pt-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-[11px] font-semibold text-ink-soft">
                  {review.initials}
                </div>
                <div>
                  <p className="flex items-center gap-1 text-sm font-medium text-ink">
                    {review.name}
                    {review.verified && (
                      <BadgeCheck
                        size={13}
                        className="text-ink-muted"
                        aria-label="Verified buyer"
                      />
                    )}
                  </p>
                  <p className="text-xs text-ink-muted">{review.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
