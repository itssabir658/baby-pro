import { Hero } from "@/components/Hero";
import { PainPoints } from "@/components/PainPoints";
import { Solution } from "@/components/Solution";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { Benefits } from "@/components/Benefits";
import { Comparison } from "@/components/Comparison";
import { Gallery } from "@/components/Gallery";
import { ProductDemo } from "@/components/ProductDemo";
import { Testimonials } from "@/components/Testimonials";
import { TrustSection } from "@/components/TrustSection";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { StickyCart } from "@/components/StickyCart";
import { ExitIntentPopup } from "@/components/ExitIntentPopup";
import { RecentlyPurchasedPopup } from "@/components/RecentlyPurchasedPopup";
import { getFeaturedProduct } from "@/lib/product";

export default async function Home() {
  const product = await getFeaturedProduct();

  return (
    <>
      <Hero product={product} />
      <PainPoints />
      <Solution />
      <HowItWorks />
      <Features />
      <Benefits />
      <Comparison />
      <Gallery />
      <ProductDemo />
      <Testimonials />
      <TrustSection />
      <FAQ />
      <CTA product={product} />
      <Footer />

      <StickyCart product={product} />
      <ExitIntentPopup />
      <RecentlyPurchasedPopup />
    </>
  );
}
