"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  threshold?: string;
}

export function ScrollReveal({
  children,
  className,
  direction = "up",
  distance = 40,
  duration = 0.8,
  delay = 0,
  stagger = 0,
  threshold = "top 85%",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const element = containerRef.current;

      const getDirection = () => {
        switch (direction) {
          case "up":
            return { y: distance, x: 0 };
          case "down":
            return { y: -distance, x: 0 };
          case "left":
            return { y: 0, x: distance };
          case "right":
            return { y: 0, x: -distance };
          default:
            return { y: 0, x: 0 };
        }
      };

      const { x, y } = getDirection();

      gsap.set(element, {
        opacity: 0,
        x,
        y,
      });

      gsap.to(element, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: threshold,
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [direction, distance, duration, delay, stagger, threshold]);

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}
