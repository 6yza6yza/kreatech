"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  speed?: "slow" | "normal" | "fast";
  direction?: "left" | "right";
  pauseOnHover?: boolean;
}

export function Marquee({
  children,
  className,
  speed = "normal",
  direction = "left",
  pauseOnHover = false,
}: MarqueeProps) {
  const speedClass = {
    slow: "animate-[marquee_60s_linear_infinite]",
    normal: "animate-[marquee_40s_linear_infinite]",
    fast: "animate-[marquee_20s_linear_infinite]",
  };

  return (
    <div
      className={cn(
        "overflow-hidden whitespace-nowrap",
        pauseOnHover && "hover:[&>div]:pause",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex gap-8",
          speedClass[speed],
          direction === "right" && "[animation-direction:reverse]"
        )}
        style={{
          animationPlayState: "running",
        }}
      >
        {children}
        {children}
        {children}
        {children}
      </div>
    </div>
  );
}
