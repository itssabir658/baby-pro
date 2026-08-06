"use client";

import { motion } from "framer-motion";
import type { ShopifyProduct } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { ProductPhoto } from "./ui/ProductPhoto";
import { showcase } from "@/data/content";

export function ProductShowcase({ product }: { product: ShopifyProduct }) {
  const images = product.images.length
    ? product.images
    : product.featuredImage
      ? [product.featuredImage]
      : [];
  const mainImage = images[0] ?? null;
  const stripImages = images.slice(1, 4);

  return (
    <section id="showcase" className="border-t border-ink/8 py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="left"
          eyebrow="The details"
          title="Built to disappear into your routine."
          className="mx-0 max-w-xl"
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-2 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream"
          >
            {mainImage && (
              <ProductPhoto
                src={mainImage.url}
                alt={mainImage.altText ?? product.title}
                className="h-full w-full"
              />
            )}
          </motion.div>

          <div className="flex flex-col justify-center divide-y divide-ink/10">
            {showcase.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex gap-4 py-6 first:pt-0 last:pb-0"
              >
                <item.icon
                  size={20}
                  strokeWidth={1.6}
                  className="mt-0.5 shrink-0 text-ink-muted"
                />
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {stripImages.length > 0 && (
          <div
            className={cn(
              "mt-4 grid grid-cols-2 gap-4 lg:mt-6",
              stripImages.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
            )}
          >
            {stripImages.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative aspect-square overflow-hidden rounded-2xl bg-cream"
              >
                <ProductPhoto
                  src={img.url}
                  alt={img.altText ?? product.title}
                  className="h-full w-full"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
