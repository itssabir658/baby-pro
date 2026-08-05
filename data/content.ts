import {
  BatteryCharging,
  Droplets,
  Feather,
  Gauge,
  Luggage,
  Milk,
  Shield,
  Sparkles,
  Thermometer,
  Timer,
  Wifi,
  Wind,
} from "lucide-react";

export const painPoints = [
  {
    title: "Cold milk, hot car ride",
    text: "You're twenty minutes from home and the bottle's gone lukewarm. She knows. She's letting everyone in the car know.",
  },
  {
    title: "The 3am kitchen shuffle",
    text: "Bleary-eyed, holding a screaming newborn, waiting on a saucepan of water to \"just get warm enough already.\"",
  },
  {
    title: "The airport gate scramble",
    text: "Begging a barista for hot water, praying the microwave at the gas station hasn't been used for burritos all day.",
  },
  {
    title: "The thermos that never works",
    text: "Fill it at home, and by feed time it's either scalding or stone cold — there's no in-between, and no way to check.",
  },
  {
    title: "Guessing with the microwave",
    text: "Uneven hot spots, destroyed nutrients, and that nagging fear you just burned your baby's mouth without knowing it.",
  },
  {
    title: "A diaper bag full of gadgets",
    text: "A warmer that needs an outlet, a thermos that leaks, and a bottle bag that's somehow always missing the one thing you need.",
  },
];

export const solutionPoints = [
  { icon: Luggage, label: "Fully Portable", text: "Fits in one hand, in any bag, for any outing." },
  { icon: BatteryCharging, label: "USB-C Rechargeable", text: "Charges like your phone. No outlets, no cords tethering you to the kitchen." },
  { icon: Timer, label: "60–90 Second Heating", text: "From room temp to feed-ready before your baby finishes crying." },
  { icon: Thermometer, label: "Safe, Consistent Temp", text: "Capped at 104°F to protect nutrients and prevent scalding, every time." },
  { icon: Wind, label: "Travel Friendly", text: "TSA-safe, leakproof, and small enough to disappear into a diaper bag pocket." },
  { icon: Feather, label: "Featherlight", text: "At 6.7oz, it's lighter than most bottles it's warming." },
  { icon: Droplets, label: "Effortless Cleaning", text: "Removable silicone sleeve, dishwasher-safe, no narrow necks to scrub." },
  { icon: Shield, label: "100% BPA-Free", text: "Medical-grade materials, the same standard used in hospital NICUs." },
];

export const features = [
  { icon: Timer, title: "Fast Heating", text: "Room-temp milk, warm in 60–90 seconds flat." },
  { icon: Gauge, title: "Temperature Display", text: "A soft LED ring shows exactly where you are, at a glance." },
  { icon: BatteryCharging, title: "Long-Life Battery", text: "Up to 8 warm-ups per charge — days, not hours." },
  { icon: Milk, title: "Fits Every Bottle", text: "Avent, Dr. Brown's, Comotomo, Tommee Tippee & more." },
  { icon: Droplets, title: "100% Leakproof", text: "Sealed silicone chamber, tested upside-down and in transit." },
  { icon: Shield, title: "Food-Grade Materials", text: "Medical-grade silicone, zero BPA, zero compromise." },
  { icon: Wifi, title: "Smart Auto Shutoff", text: "Senses when milk hits temp and stops — no overheating, ever." },
  { icon: Sparkles, title: "Travel Ready", text: "TSA-friendly size with a magnetic charging cap that won't get lost." },
];

export const benefits = [
  { title: "More Sleep", text: "Warm a bottle in the dark in under 90 seconds — back to bed before you're even fully awake." },
  { title: "Less Crying", text: "No more waiting-induced meltdowns. Warm milk arrives before frustration does." },
  { title: "Stress-Free Travel", text: "Planes, cars, hotels, hikes — warm milk is never more than a charge away." },
  { title: "Peace of Mind", text: "Consistent, pediatrician-safe temperature, every single time. No guessing." },
  { title: "Always-Warm Milk", text: "Whether it's minute one or hour six of the outing, it's ready when they are." },
  { title: "Happier Baby", text: "Comfortable, familiar warmth means faster, calmer feeds." },
  { title: "Happier Parents", text: "One less thing to manage in the hardest, most beautiful season of your life." },
];

export const comparisonRows = [
  { feature: "Heats in under 2 minutes", nestwarm: true, thermos: false, hotWater: false, microwave: true },
  { feature: "Consistent, safe temperature", nestwarm: true, thermos: false, hotWater: false, microwave: false },
  { feature: "Fully portable / no outlet", nestwarm: true, thermos: true, hotWater: false, microwave: false },
  { feature: "Preserves breast milk nutrients", nestwarm: true, thermos: true, hotWater: true, microwave: false },
  { feature: "No cold or hot spots", nestwarm: true, thermos: false, hotWater: false, microwave: false },
  { feature: "Works at 3am without a kitchen", nestwarm: true, thermos: false, hotWater: false, microwave: false },
  { feature: "Easy one-piece cleaning", nestwarm: true, thermos: false, hotWater: true, microwave: true },
  { feature: "TSA / travel friendly", nestwarm: true, thermos: true, hotWater: false, microwave: false },
];

export const gallery = [
  { title: "On the road", caption: "Backseat feeds, zero stress", tone: "warm" as const },
  { title: "At the airport", caption: "Gate-side, ready in 90 seconds", tone: "cream" as const },
  { title: "Night feeds", caption: "Bedside, one press in the dark", tone: "dark" as const },
  { title: "Picnic in the park", caption: "Warm milk, anywhere the day takes you", tone: "green" as const },
  { title: "Hotel getaways", caption: "No kettle? No problem.", tone: "cream" as const },
  { title: "Home, always ready", caption: "Docked, charged, on standby", tone: "warm" as const },
];

export const trustFeatures = [
  { icon: "returns", title: "30-Day Returns", text: "Try it risk-free. Full refund, no questions." },
  { icon: "secure", title: "Secure Payments", text: "256-bit SSL encryption on every order." },
  { icon: "shipping", title: "Fast Shipping", text: "Ships within 24 hours, tracked door to door." },
  { icon: "warranty", title: "1-Year Warranty", text: "We stand behind the build, fully." },
  { icon: "support", title: "Real Support", text: "A real parent-support team, 7 days a week." },
  { icon: "ssl", title: "SSL Secure Checkout", text: "Your data is encrypted and never sold." },
];

export const howItWorks = [
  {
    step: "01",
    title: "Pour the milk",
    text: "Fill your baby's own bottle as usual — breast milk or formula, straight from the fridge or room temp.",
  },
  {
    step: "02",
    title: "Slide, press, go",
    text: "Slide the bottle into the sleeve, tap the button once. The ring glows amber while it works.",
  },
  {
    step: "03",
    title: "Feed baby",
    text: "A soft chime and a green glow mean it's ready — safe, even, feed-ready warmth in your hand.",
  },
];
