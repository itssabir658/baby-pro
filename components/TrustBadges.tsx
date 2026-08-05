import { RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import { cn } from "@/lib/utils";

const badges = [
  { icon: ShieldCheck, label: "30-Day Guarantee" },
  { icon: Truck, label: "Free Shipping" },
  { icon: RefreshCcw, label: "Money Back Guarantee" },
];

export function TrustBadges({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-6 gap-y-3",
        className
      )}
    >
      {badges.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className={cn(
            "flex items-center gap-2 text-sm font-medium",
            variant === "light" ? "text-white/85" : "text-ink-soft"
          )}
        >
          <Icon
            size={17}
            strokeWidth={1.8}
            className={variant === "light" ? "text-primary-200" : "text-trust"}
          />
          {label}
        </li>
      ))}
    </ul>
  );
}
