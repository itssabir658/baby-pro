import {
  BatteryCharging,
  Gauge,
  ShieldCheck,
  Sparkles,
  ThermometerSun,
  Wand2,
} from "lucide-react";

/**
 * Ad copy grounded in the real product listing (Shopify Admin): a
 * wireless, USB-rechargeable heating sleeve with a digital display and
 * adjustable temperature settings, built to hold milk at a steady,
 * feed-safe warmth — not a plug-in reheat-from-cold appliance. Claims
 * below are written to match that mechanism.
 */

export const hero = {
  eyebrow: "Wireless · Rechargeable · Precision Warmth",
  headline: "Warmth that travels with you.",
  sub: "A wireless heating sleeve that holds milk at a steady, feed-safe temperature for hours — no outlet, no cord, no watching the clock.",
};

export const benefits = [
  {
    n: "01",
    title: "No cord, no outlet",
    text: "Charges once over USB-C, then runs fully wireless — in the car, on a flight, at 3am, anywhere a plug isn't.",
  },
  {
    n: "02",
    title: "Precise, steady heat",
    text: "A digital display and adjustable settings hold milk at a consistent, safe warmth instead of swinging hot and cold.",
  },
  {
    n: "03",
    title: "Fits the bottle you already own",
    text: "The insulation sleeve stretches to fit most bottle brands and shapes — one warmer, every bottle in the house.",
  },
  {
    n: "04",
    title: "Built to keep up with you",
    text: "Slim enough for a diaper bag side pocket, sturdy enough for daily use, easy to wipe down between feeds.",
  },
];

export const showcase = [
  {
    title: "Digital display, dialed in",
    text: "See and set the exact temperature — no guessing whether it's too hot or already gone cold.",
    icon: Gauge,
  },
  {
    title: "USB-C rechargeable",
    text: "Charges from any phone charger or power bank. One charge, hours of standby warmth.",
    icon: BatteryCharging,
  },
  {
    title: "Universal insulation sleeve",
    text: "A flexible fit built for the bottles you already have — no adapters, no separate sizes to buy.",
    icon: Wand2,
  },
  {
    title: "Consistent, feed-safe warmth",
    text: "Holds a steady temperature instead of overheating milk or letting it slide cold mid-outing.",
    icon: ThermometerSun,
  },
];

export const trustLine = {
  rating: "4.8",
  count: "1,200+",
  guarantee: "30-day returns",
};

export const microTrust = [
  { icon: ShieldCheck, text: "30-day returns" },
  { icon: Sparkles, text: "Ships in 24 hours" },
  { icon: BatteryCharging, text: "USB-C rechargeable" },
];
