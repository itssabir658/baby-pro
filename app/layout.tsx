import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { getFeaturedProduct } from "@/lib/product";
import { faqItems } from "@/data/faq";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nestwarm-baby.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nestwarm™ | Portable Baby Bottle Warmer — Warm Milk Anywhere",
    template: "%s | Nestwarm",
  },
  description:
    "A wireless, USB-C rechargeable heating sleeve that holds milk at a steady, feed-safe temperature for hours — no outlet, no cord. Fits most bottle brands. 30-day returns.",
  keywords: [
    "portable baby bottle warmer",
    "wireless bottle warmer",
    "rechargeable bottle warmer",
    "USB baby bottle warmer",
    "travel bottle warmer",
  ],
  applicationName: "Nestwarm",
  authors: [{ name: "Nestwarm" }],
  creator: "Nestwarm",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Nestwarm",
    title: "Nestwarm™ | Portable Baby Bottle Warmer — Warm Milk Anywhere",
    description:
      "A wireless heating sleeve that holds milk at a steady, feed-safe temperature for hours. No outlet, no cord — charge once, carry anywhere.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nestwarm Portable Baby Bottle Warmer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nestwarm™ | Portable Baby Bottle Warmer",
    description:
      "A wireless heating sleeve that holds milk at a steady, feed-safe temperature for hours. No outlet, no cord.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#FF8A00",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const product = await getFeaturedProduct();

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: `${siteUrl}/og-image.png`,
    brand: { "@type": "Brand", name: "Nestwarm" },
    offers: {
      "@type": "Offer",
      url: siteUrl,
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      price: product.priceRange.minVariantPrice.amount,
      availability: product.availableForSale
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: "0",
          currency: product.priceRange.minVariantPrice.currencyCode,
        },
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "1284",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body className="font-body">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main-content">{children}</main>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
