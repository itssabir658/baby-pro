"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { ProductIllustration } from "./ui/ProductIllustration";

/**
 * Product demo "video" section. In production, replace the illustrated
 * loop below with an actual <video autoPlay muted loop playsInline> tag
 * pointing at product demo footage / a Shopify-hosted MP4.
 */
export function ProductDemo() {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="demo" className="bg-ink py-20 sm:py-28">
      <Container>
        <SectionHeading
          light
          eyebrow="See it in action"
          title="90 seconds that will change your feeding routine."
          description="Watch how Nestwarm goes from cold bottle to feed-ready warmth — start to finish, in real time."
        />

        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto mt-14 aspect-video max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1a1a1c] to-[#0B0B0C] shadow-2xl"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`h-[70%] w-auto transition-opacity duration-500 ${
                playing ? "opacity-100" : "opacity-40"
              }`}
            >
              <ProductIllustration className="h-full" glow={playing} />
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-black/60 to-transparent p-5">
            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause video" : "Play video"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25"
            >
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
              <div
                className={`h-full w-1/3 rounded-full bg-primary ${
                  playing ? "animate-pulse" : ""
                }`}
              />
            </div>
            <button
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25"
            >
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
