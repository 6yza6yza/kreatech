"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { techStack } from "@/data";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

function TechIcon({ name, category }: { name: string; category: string }) {
  return (
    <div
      className={cn(
        "group flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-300 hover:bg-bg-tertiary cursor-default",
        "opacity-50 hover:opacity-100"
      )}
    >
      <div className="w-12 h-12 rounded-xl bg-bg-tertiary flex items-center justify-center group-hover:bg-accent/20 transition-colors">
        <span className="font-mono text-xs text-text-muted group-hover:text-accent transition-colors">
          {name.slice(0, 2).toUpperCase()}
        </span>
      </div>
      <span className="font-mono text-xs text-text-muted group-hover:text-text-primary transition-colors">
        {name}
      </span>
    </div>
  );
}

export function TechOrbit() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".orbit-ring",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.2,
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

  const frameworks = techStack.filter((t) => t.category === "framework");
  const languages = techStack.filter((t) => t.category === "language");
  const platforms = techStack.filter((t) => t.category === "platform");

  return (
    <section ref={sectionRef} className="py-32 px-6 content-auto">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="mb-20 text-center">
          <SplitTextReveal
            as="h2"
            className="font-display text-[2.5rem] md:text-[4rem] font-bold leading-[1.05] mb-6"
          >
            Our Toolkit
          </SplitTextReveal>
          <p className="font-body text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
            We choose the right tools for each project. Here&apos;s what we work
            with most.
          </p>
        </div>

        {/* Orbital Diagram - Desktop */}
        <div className="hidden lg:block relative h-[600px]">
          {/* Center Logo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-24 h-24 rounded-full bg-bg-secondary border border-border flex items-center justify-center">
              <span className="font-display font-bold text-xl">K</span>
            </div>
          </div>

          {/* Inner Ring - Frameworks */}
          <div className="orbit-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full border border-border-subtle animate-[spin_60s_linear_infinite]">
            {frameworks.map((tech, i) => {
              const angle = (i / frameworks.length) * 360;
              const rad = (angle * Math.PI) / 180;
              const x = Math.cos(rad) * 140;
              const y = Math.sin(rad) * 140;
              return (
                <div
                  key={tech.name}
                  className="absolute top-1/2 left-1/2 animate-[spin_60s_linear_infinite_reverse]"
                  style={{
                    transform: `translate(${x - 24}px, ${y - 24}px)`,
                  }}
                >
                  <TechIcon name={tech.name} category={tech.category} />
                </div>
              );
            })}
          </div>

          {/* Middle Ring - Languages */}
          <div className="orbit-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-border-subtle animate-[spin_80s_linear_infinite_reverse]">
            {languages.map((tech, i) => {
              const angle = (i / languages.length) * 360 + 36;
              const rad = (angle * Math.PI) / 180;
              const x = Math.cos(rad) * 210;
              const y = Math.sin(rad) * 210;
              return (
                <div
                  key={tech.name}
                  className="absolute top-1/2 left-1/2 animate-[spin_80s_linear_infinite]"
                  style={{
                    transform: `translate(${x - 24}px, ${y - 24}px)`,
                  }}
                >
                  <TechIcon name={tech.name} category={tech.category} />
                </div>
              );
            })}
          </div>

          {/* Outer Ring - Platforms */}
          <div className="orbit-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-border-subtle animate-[spin_100s_linear_infinite]">
            {platforms.map((tech, i) => {
              const angle = (i / platforms.length) * 360 + 18;
              const rad = (angle * Math.PI) / 180;
              const x = Math.cos(rad) * 280;
              const y = Math.sin(rad) * 280;
              return (
                <div
                  key={tech.name}
                  className="absolute top-1/2 left-1/2 animate-[spin_100s_linear_infinite_reverse]"
                  style={{
                    transform: `translate(${x - 24}px, ${y - 24}px)`,
                  }}
                >
                  <TechIcon name={tech.name} category={tech.category} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Grid Layout - Mobile/Tablet */}
        <div className="lg:hidden">
          {/* Frameworks */}
          <div className="mb-12">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-6">
              Frameworks
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
              {frameworks.map((tech) => (
                <TechIcon key={tech.name} name={tech.name} category={tech.category} />
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="mb-12">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-6">
              Languages
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
              {languages.map((tech) => (
                <TechIcon key={tech.name} name={tech.name} category={tech.category} />
              ))}
            </div>
          </div>

          {/* Platforms */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-6">
              Platforms
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
              {platforms.map((tech) => (
                <TechIcon key={tech.name} name={tech.name} category={tech.category} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
