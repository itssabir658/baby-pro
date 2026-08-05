import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type ArtTone = "warm" | "cream" | "dark" | "green";

const toneClasses: Record<ArtTone, string> = {
  warm: "bg-[radial-gradient(120%_120%_at_15%_0%,#FFC88A_0%,#FF8A00_45%,#B35E00_100%)]",
  cream:
    "bg-[radial-gradient(120%_120%_at_15%_0%,#FFFFFF_0%,#FFE9D2_55%,#FFC88A_100%)]",
  dark: "bg-[radial-gradient(120%_120%_at_15%_0%,#3A3A3C_0%,#0B0B0C_60%,#000000_100%)]",
  green:
    "bg-[radial-gradient(120%_120%_at_15%_0%,#BEEBD2_0%,#2FAE66_55%,#1F8A4F_100%)]",
};

const textToneClasses: Record<ArtTone, string> = {
  warm: "text-white",
  cream: "text-ink",
  dark: "text-white",
  green: "text-white",
};

/**
 * Premium gradient placeholder standing in for photography.
 * Swap the wrapping <div> for a Next.js <Image> once real photography /
 * Shopify product media is available — the aspect ratio & rounding are
 * intentionally kept on the parent so the swap is a one-line change.
 */
export function PlaceholderArt({
  tone = "warm",
  icon: Icon,
  label,
  caption,
  className,
  iconSize = 40,
}: {
  tone?: ArtTone;
  icon?: LucideIcon;
  label?: string;
  caption?: string;
  className?: string;
  iconSize?: number;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center overflow-hidden",
        toneClasses[tone],
        className
      )}
      role="img"
      aria-label={label ?? caption ?? "Product lifestyle image"}
    >
      <div className="absolute inset-0 bg-grain mix-blend-overlay" />
      <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-14 -right-10 h-52 w-52 rounded-full bg-black/10 blur-3xl" />

      {Icon && (
        <div
          className={cn(
            "relative z-10 flex items-center justify-center rounded-full border backdrop-blur-md",
            tone === "cream"
              ? "border-ink/10 bg-white/60"
              : "border-white/25 bg-white/15"
          )}
          style={{ width: iconSize * 2, height: iconSize * 2 }}
        >
          <Icon
            width={iconSize}
            height={iconSize}
            strokeWidth={1.5}
            className={textToneClasses[tone]}
          />
        </div>
      )}
      {(label || caption) && (
        <div className="relative z-10 mt-4 px-6 text-center">
          {label && (
            <p className={cn("text-sm font-semibold", textToneClasses[tone])}>
              {label}
            </p>
          )}
          {caption && (
            <p
              className={cn(
                "mt-1 text-xs opacity-80",
                textToneClasses[tone]
              )}
            >
              {caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
