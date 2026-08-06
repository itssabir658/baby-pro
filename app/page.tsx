import { Hero } from "@/components/Hero";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Benefits } from "@/components/Benefits";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { StickyCart } from "@/components/StickyCart";
import { getFeaturedProduct } from "@/lib/product";

export default async function Home() {
  const product = await getFeaturedProduct();

  return (
    <>
      <Hero product={product} />
      <ProductShowcase product={product} />
      <Benefits />
      <Testimonials />
      <FAQ />
      <CTA product={product} />
      <Footer />

      <StickyCart product={product} />
    </>
  );
}
