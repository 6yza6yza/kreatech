"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedCounterProps {
  value: number | string;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number;
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  className,
  duration = 2,
}: AnimatedCounterProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!counterRef.current) return;

    const numericValue =
      typeof value === "string" ? parseFloat(value.replace(/[^0-9.]/g, "")) : value;

    const isDecimal = numericValue % 1 !== 0;

    const ctx = gsap.context(() => {
      const counter = { value: 0 };

      gsap.to(counter, {
        value: numericValue,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: counterRef.current,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => {
          if (isDecimal) {
            setDisplayValue(counter.value.toFixed(1));
          } else {
            setDisplayValue(Math.round(counter.value).toLocaleString());
          }
        },
      });
    }, counterRef);

    return () => ctx.revert();
  }, [value, duration]);

  return (
    <span ref={counterRef} className={cn("tabular-nums", className)}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
