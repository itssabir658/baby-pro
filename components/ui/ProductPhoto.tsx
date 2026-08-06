import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Thin wrapper around next/image for real Shopify product photography.
 * Deliberately unstyled beyond object-fit — rounding, borders, and aspect
 * ratio live on the caller so each section can compose its own layout.
 */
export function ProductPhoto({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-cream", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
