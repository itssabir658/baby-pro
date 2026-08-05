export interface Review {
  name: string;
  role: string;
  rating: number;
  text: string;
  verified: boolean;
  initials: string;
  gradient: string;
}

export const reviews: Review[] = [
  {
    name: "Amelia R.",
    role: "Mom of 2, Austin TX",
    rating: 5,
    text: "The 3am feeds used to break me. Now I press one button in the dark and it's warm before I've finished getting her out of the crib. I didn't know a $60 product could change how I feel about parenting, but here we are.",
    verified: true,
    initials: "AR",
    gradient: "from-primary-300 to-primary-500",
  },
  {
    name: "James K.",
    role: "Dad of 1, Denver CO",
    rating: 5,
    text: "We flew cross-country with our daughter and this thing was the MVP of the trip. No more begging flight attendants for hot water or panicking about airport outlets. Charged once, used it six times.",
    verified: true,
    initials: "JK",
    gradient: "from-trust to-trust-dark",
  },
  {
    name: "Priya N.",
    role: "Mom of 1, Chicago IL",
    rating: 5,
    text: "I was skeptical of another 'must-have' baby gadget, but this actually replaced three things in our diaper bag — the thermos, the bottle warmer, and my anxiety. It fits our Dr. Brown's perfectly.",
    verified: true,
    initials: "PN",
    gradient: "from-primary-400 to-primary-600",
  },
  {
    name: "Marcus T.",
    role: "Dad of 2, Brooklyn NY",
    rating: 5,
    text: "Genuinely well-engineered. The temperature is consistent every single time, it doesn't leak, and it looks nice enough that I'm not embarrassed pulling it out at a restaurant. Worth every dollar.",
    verified: true,
    initials: "MT",
    gradient: "from-ink-soft to-ink",
  },
  {
    name: "Sofia D.",
    role: "Mom of 1, Miami FL",
    rating: 5,
    text: "Night feeds went from a 15-minute ordeal of shuffling to the kitchen and waiting by the stove to under 2 minutes, bottle in hand. My husband and I actually get more sleep now. Not exaggerating.",
    verified: true,
    initials: "SD",
    gradient: "from-primary-300 to-trust",
  },
  {
    name: "Daniel W.",
    role: "Dad of 3, Seattle WA",
    rating: 5,
    text: "Third kid, first time we've had gear this thoughtfully made. The battery genuinely lasts days, not hours. Wish it existed for our first two.",
    verified: true,
    initials: "DW",
    gradient: "from-primary-500 to-primary-700",
  },
];
