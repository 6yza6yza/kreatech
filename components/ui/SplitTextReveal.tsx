"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextRevealProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  splitBy?: "words" | "characters";
  stagger?: number;
  duration?: number;
  delay?: number;
  trigger?: boolean;
}

export function SplitTextReveal({
  children,
  className,
  as: Component = "span",
  splitBy = "words",
  stagger = 0.08,
  duration = 0.8,
  delay = 0,
  trigger = true,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  const items =
    splitBy === "words" ? children.split(" ") : children.split("");

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const elements = containerRef.current?.querySelectorAll(".split-item");

      if (!elements) return;

      gsap.set(elements, {
        y: 40,
        opacity: 0,
        rotateX: -15,
      });

      const animation = gsap.to(elements, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration,
        stagger,
        delay,
        ease: "power3.out",
        ...(trigger && {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
        }),
      });

      if (!trigger) {
        animation.play();
      }
    }, containerRef);

    return () => ctx.revert();
  }, [children, stagger, duration, delay, trigger]);

  return (
    <Component ref={containerRef as React.RefObject<HTMLHeadingElement>} className={cn("inline-block", className)}>
      {items.map((item, index) => (
        <span key={index} className="inline-block overflow-hidden">
          <span className="split-item inline-block" style={{ perspective: "1000px" }}>
            {item}
            {splitBy === "words" && index < items.length - 1 && "\u00A0"}
          </span>
        </span>
      ))}
    </Component>
  );
}
