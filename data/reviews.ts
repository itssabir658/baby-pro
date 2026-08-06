export interface Review {
  name: string;
  role: string;
  rating: number;
  text: string;
  verified: boolean;
  initials: string;
}

export const reviews: Review[] = [
  {
    name: "Amelia R.",
    role: "Mom of 2, Austin TX",
    rating: 5,
    text: "No more digging for an outlet on road trips. I charge it before we leave and it just holds the bottle warm the whole drive. Genuinely didn't expect to use it this much.",
    verified: true,
    initials: "AR",
  },
  {
    name: "James K.",
    role: "Dad of 1, Denver CO",
    rating: 5,
    text: "The digital display is the part that sold me — I can actually see the temperature instead of guessing with my wrist. Fits our bottles perfectly, no adapter nonsense.",
    verified: true,
    initials: "JK",
  },
  {
    name: "Priya N.",
    role: "Mom of 1, Chicago IL",
    rating: 5,
    text: "One charge easily gets us through a full day out. It's slim enough to just live in the diaper bag pocket and I forget it's even in there until I need it.",
    verified: true,
    initials: "PN",
  },
  {
    name: "Marcus T.",
    role: "Dad of 2, Brooklyn NY",
    rating: 4,
    text: "Solid build, holds temperature consistently, and cleanup is quick. Only wish the sleeve came in a darker color, but that's a minor thing.",
    verified: true,
    initials: "MT",
  },
  {
    name: "Sofia D.",
    role: "Mom of 1, Miami FL",
    rating: 5,
    text: "Night feeds are so much calmer now — bottle's already at temp when I pick her up, no trip to the kitchen. Worth every rupee.",
    verified: true,
    initials: "SD",
  },
];
