"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Abstract product render of the warmer used across the hero and product
 * gallery. Standing in for studio photography — a stylized, on-brand SVG
 * rather than a stock/AliExpress-style photo. Swap the <motion.svg> below
 * for a <Image src={product.featuredImage.url} /> once real product
 * photography is connected via Shopify.
 */
export function ProductIllustration({
  className,
  glow = true,
}: {
  className?: string;
  glow?: boolean;
}) {
  return (
    <div className={cn("relative", className)}>
      {glow && (
        <div className="absolute inset-0 scale-90 rounded-full bg-primary/30 blur-[80px]" />
      )}
      <motion.svg
        viewBox="0 0 480 560"
        fill="none"
        className="relative z-10 h-full w-full drop-shadow-[0_30px_60px_rgba(255,138,0,0.25)]"
        initial={{ y: 0 }}
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFE9D2" />
          </linearGradient>
          <linearGradient id="sleeve" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF9D33" />
            <stop offset="100%" stopColor="#E67A00" />
          </linearGradient>
          <linearGradient id="bottle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFF4E5" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="ring" cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor="#2FAE66" stopOpacity="0" />
            <stop offset="100%" stopColor="#2FAE66" stopOpacity="0.55" />
          </radialGradient>
        </defs>

        {/* base shadow */}
        <ellipse cx="240" cy="512" rx="130" ry="20" fill="#0B0B0C" opacity="0.08" />

        {/* bottle */}
        <rect x="176" y="60" width="128" height="230" rx="34" fill="url(#bottle)" stroke="#FFD9AD" strokeWidth="2" />
        <rect x="196" y="30" width="88" height="46" rx="18" fill="#FFFFFF" stroke="#FFD9AD" strokeWidth="2" />
        <rect x="210" y="14" width="60" height="24" rx="10" fill="#FF8A00" />
        <line x1="192" y1="120" x2="288" y2="120" stroke="#FFD9AD" strokeWidth="2" />
        <line x1="192" y1="160" x2="288" y2="160" stroke="#FFD9AD" strokeWidth="2" />
        <line x1="192" y1="200" x2="288" y2="200" stroke="#FFD9AD" strokeWidth="2" />

        {/* warmer body */}
        <rect x="90" y="270" width="300" height="230" rx="56" fill="url(#body)" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="90" y="270" width="300" height="230" rx="56" fill="url(#sleeve)" opacity="0.08" />

        {/* sleeve opening */}
        <rect x="150" y="252" width="180" height="70" rx="30" fill="url(#sleeve)" />
        <rect x="166" y="264" width="148" height="46" rx="20" fill="#0B0B0C" opacity="0.18" />

        {/* LED ring */}
        <circle cx="240" cy="410" r="70" fill="url(#ring)" />
        <circle cx="240" cy="410" r="46" fill="#FFFFFF" opacity="0.7" />
        <circle cx="240" cy="410" r="46" stroke="#2FAE66" strokeWidth="4" fill="none" />
        <circle cx="240" cy="410" r="8" fill="#2FAE66" />

        {/* USB-C port */}
        <rect x="216" y="486" width="48" height="10" rx="5" fill="#0B0B0C" opacity="0.25" />

        {/* floating badge: temperature */}
        <g>
          <rect x="8" y="330" width="118" height="46" rx="23" fill="white" stroke="#FFE7CC" strokeWidth="2" />
          <text x="30" y="359" fontSize="18" fontWeight="700" fill="#0B0B0C" fontFamily="ui-sans-serif, system-ui">104°F</text>
        </g>

        {/* floating badge: time */}
        <g>
          <rect x="354" y="120" width="118" height="46" rx="23" fill="white" stroke="#FFE7CC" strokeWidth="2" />
          <text x="374" y="149" fontSize="16" fontWeight="700" fill="#0B0B0C" fontFamily="ui-sans-serif, system-ui">90 sec</text>
        </g>
      </motion.svg>
    </div>
  );
}
