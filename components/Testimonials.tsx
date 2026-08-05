"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Quote } from "lucide-react";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { StarRating } from "./ui/StarRating";
import { reviews } from "@/data/reviews";

export function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="24,000+ happy families"
          title="Parents don't just like it. They depend on it."
          description="Real reviews from real moms and dads who were done with cold bottles."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="flex flex-col rounded-3xl border border-ink/10 bg-cream/50 p-6 shadow-soft"
            >
              <Quote className="mb-3 text-primary-200" size={26} strokeWidth={1.5} />
              <StarRating rating={review.rating} size={15} />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${review.gradient} text-xs font-bold text-white`}
                >
                  {review.initials}
                </div>
                <div>
                  <p className="flex items-center gap-1 text-sm font-semibold text-ink">
                    {review.name}
                    {review.verified && (
                      <BadgeCheck
                        size={14}
                        className="text-trust"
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
