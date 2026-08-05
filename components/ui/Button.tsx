"use client";

import { useState, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "dark";
type ButtonSize = "sm" | "md" | "lg";

interface RippleButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white shadow-glow hover:bg-primary-600 focus-visible:ring-primary-300",
  secondary:
    "bg-ink text-white hover:bg-ink-soft focus-visible:ring-ink/30",
  outline:
    "border-2 border-ink/15 bg-white text-ink hover:border-ink/30 hover:bg-cream focus-visible:ring-ink/20",
  ghost:
    "bg-white/10 text-white backdrop-blur-md border border-white/25 hover:bg-white/20 focus-visible:ring-white/40",
  dark: "bg-ink text-white hover:bg-black focus-visible:ring-white/30",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm gap-1.5",
  md: "h-12 px-6 text-[15px] gap-2",
  lg: "h-14 px-8 text-base gap-2.5",
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  onClick,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<
    { x: number; y: number; id: number }[]
  >([]);

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((r) => [
      ...r,
      { x: e.clientX - rect.left, y: e.clientY - rect.top, id },
    ]);
    window.setTimeout(() => {
      setRipples((r) => r.filter((ripple) => ripple.id !== id));
    }, 650);
    onClick?.(e);
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "group relative inline-flex select-none items-center justify-center overflow-hidden rounded-full font-semibold transition-all duration-300 ease-out active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {icon && iconPosition === "left" && (
        <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <span className="relative z-10">{children}</span>
      {icon && iconPosition === "right" && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/40 animate-ripple"
          style={{
            left: r.x - 10,
            top: r.y - 10,
            width: 20,
            height: 20,
          }}
        />
      ))}
    </button>
  );
}
