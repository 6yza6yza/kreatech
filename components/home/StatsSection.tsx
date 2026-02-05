"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Marquee } from "@/components/ui/Marquee";
import { stats } from "@/data";

gsap.registerPlugin(ScrollTrigger);

const clientLogos = [
  "Acme Corp",
  "TechFlow",
  "Innovate Inc",
  "BuildRight",
  "DataCore",
  "NextGen",
  "Pioneer",
  "Velocity",
  "Quantum",
  "Apex",
];

export function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stat-item",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-32 bg-gradient-to-b from-bg-primary to-bg-secondary content-auto"
    >
      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item text-center">
              <div className="font-display text-[3rem] md:text-[4rem] lg:text-[5rem] font-light leading-none mb-2">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="tabular-nums"
                />
              </div>
              <div className="font-mono text-xs uppercase tracking-[0.1em] text-text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client Logo Marquee */}
      <div className="border-t border-b border-border-subtle py-8 opacity-40">
        <Marquee speed="slow" direction="right">
          {clientLogos.map((logo) => (
            <span
              key={logo}
              className="font-display text-2xl font-light text-text-muted px-12"
            >
              {logo}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
