"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { Marquee } from "@/components/ui/Marquee";
import { marqueeLogos } from "@/data";

// Lazy load the 3D scene
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Badge animation
      gsap.fromTo(
        badgeRef.current,
        { opacity: 0, scale: 0.9, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0.2 }
      );

      // Headline word animation
      const words = headlineRef.current?.querySelectorAll(".word");
      if (words) {
        gsap.fromTo(
          words,
          { opacity: 0, y: 60, rotateX: -15 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.4,
          }
        );
      }

      // Subheadline animation
      gsap.fromTo(
        subheadlineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 1.2 }
      );

      // CTA buttons animation
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 1.4 }
      );

      // Scroll indicator
      gsap.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, delay: 2 }
      );

      // Fade scroll indicator on scroll
      gsap.to(scrollIndicatorRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "20% top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-svh flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* 3D Scene Background */}
      <div className="absolute inset-0 pointer-events-none">
        <HeroScene />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status Badge */}
        <div ref={badgeRef} className="mb-8">
          <Badge pulse variant="default">
            Available for projects — 2025
          </Badge>
        </div>

        {/* Main Headline */}
        <h1
          ref={headlineRef}
          className="font-display text-[3rem] md:text-[5rem] lg:text-[7rem] font-light leading-[0.95] tracking-tight mb-8"
          style={{ perspective: "1000px" }}
        >
          <span className="inline-block overflow-hidden">
            <span className="word inline-block">We</span>
          </span>{" "}
          <span className="inline-block overflow-hidden">
            <span className="word inline-block">build</span>
          </span>
          <br />
          <span className="inline-block overflow-hidden">
            <GradientText className="word inline-block">what&apos;s next.</GradientText>
          </span>
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="font-body text-lg md:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Technology studio crafting web apps, mobile platforms, AI solutions,
          and digital ecosystems that move businesses forward.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact">
            <Button variant="primary" size="md">
              Start a project
            </Button>
          </Link>
          <Link href="/work">
            <Button variant="secondary" size="md">
              See our work
            </Button>
          </Link>
        </div>
      </div>

      {/* Tech Stack Marquee */}
      <div className="absolute bottom-24 left-0 right-0 opacity-30">
        <Marquee speed="slow" direction="left" className="mb-4">
          {marqueeLogos.map((logo) => (
            <span
              key={logo}
              className="font-mono text-xs uppercase tracking-wider text-text-muted px-6"
            >
              {logo}
            </span>
          ))}
        </Marquee>
        <Marquee speed="slow" direction="right">
          {[...marqueeLogos].reverse().map((logo) => (
            <span
              key={logo}
              className="font-mono text-xs uppercase tracking-wider text-text-muted px-6"
            >
              {logo}
            </span>
          ))}
        </Marquee>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-text-muted">
          <span className="font-mono text-xs uppercase tracking-wider">Scroll</span>
          <svg
            className="w-4 h-4 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
