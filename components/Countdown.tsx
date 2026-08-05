"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function getRemaining(target: number) {
  const diff = Math.max(0, target - Date.now());
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Rolling countdown that resets daily at midnight local time — creates
 * genuine urgency without a hardcoded date that goes stale.
 */
export function Countdown({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const [time, setTime] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    setTime(getRemaining(midnight.getTime()));
    const interval = setInterval(() => {
      setTime(getRemaining(midnight.getTime()));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "HRS", value: time?.hours ?? 0 },
    { label: "MIN", value: time?.minutes ?? 0 },
    { label: "SEC", value: time?.seconds ?? 0 },
  ];

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      role="timer"
      aria-live="off"
      aria-label="Offer ends in"
    >
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-2">
          <div
            className={cn(
              "flex flex-col items-center rounded-xl px-2.5 py-1.5 min-w-[46px]",
              variant === "light"
                ? "bg-white/15 text-white"
                : "bg-ink text-white"
            )}
          >
            <span className="font-display text-lg font-bold tabular-nums leading-none">
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-0.5 text-[9px] font-semibold tracking-wider opacity-70">
              {u.label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span
              className={cn(
                "text-sm font-bold",
                variant === "light" ? "text-white/50" : "text-ink/30"
              )}
            >
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
