"use client";

import { motion } from "framer-motion";
import { Car, Moon, PlaneTakeoff, Sun, Home as HomeIcon, Building2 } from "lucide-react";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { PlaceholderArt } from "./ui/PlaceholderArt";
import { gallery } from "@/data/content";

const icons = [Car, PlaneTakeoff, Moon, Sun, Building2, HomeIcon];

export function Gallery() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Wherever you go"
          title="Made for real life, not just the nursery."
          description="Car seats. Airport gates. Hotel rooms. 3am. Nestwarm shows up everywhere your family does."
        />

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[260px] md:grid-cols-3 lg:auto-rows-[300px]">
          {gallery.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={
                i === 0
                  ? "col-span-2 row-span-1 overflow-hidden rounded-3xl md:col-span-2 md:row-span-2"
                  : "overflow-hidden rounded-3xl"
              }
            >
              <div className="h-full w-full transition-transform duration-700 ease-out hover:scale-[1.06]">
                <PlaceholderArt
                  tone={item.tone}
                  icon={icons[i % icons.length]}
                  label={item.title}
                  caption={item.caption}
                  iconSize={i === 0 ? 34 : 26}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
