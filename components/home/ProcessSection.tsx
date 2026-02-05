"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { processSteps } from "@/data";

gsap.registerPlugin(ScrollTrigger);

function ProcessVisual({ step }: { step: string }) {
  switch (step) {
    case "01":
      return (
        <div className="w-full h-64 bg-bg-tertiary rounded-xl flex items-center justify-center relative overflow-hidden">
          {/* Animated lines representing discovery */}
          <div className="absolute inset-4 border border-dashed border-accent/30 rounded-lg animate-pulse" />
          <div className="absolute inset-8 border border-dashed border-accent/20 rounded-lg animate-pulse delay-100" />
          <div className="absolute inset-12 border border-dashed border-accent/10 rounded-lg animate-pulse delay-200" />
          <span className="font-mono text-xs text-text-muted">Discovery</span>
        </div>
      );
    case "02":
      return (
        <div className="w-full h-64 bg-bg-tertiary rounded-xl flex items-center justify-center relative overflow-hidden">
          {/* Nodes representing architecture */}
          <svg className="w-full h-full p-8" viewBox="0 0 200 100">
            <circle cx="30" cy="50" r="8" fill="none" stroke="#6366F1" strokeWidth="1" className="animate-pulse" />
            <circle cx="100" cy="30" r="8" fill="none" stroke="#6366F1" strokeWidth="1" className="animate-pulse delay-100" />
            <circle cx="100" cy="70" r="8" fill="none" stroke="#6366F1" strokeWidth="1" className="animate-pulse delay-200" />
            <circle cx="170" cy="50" r="8" fill="none" stroke="#6366F1" strokeWidth="1" className="animate-pulse delay-300" />
            <line x1="38" y1="50" x2="92" y2="30" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
            <line x1="38" y1="50" x2="92" y2="70" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
            <line x1="108" y1="30" x2="162" y2="50" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
            <line x1="108" y1="70" x2="162" y2="50" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
          </svg>
        </div>
      );
    case "03":
      return (
        <div className="w-full h-64 bg-bg-tertiary rounded-xl flex flex-col items-start justify-center p-6 relative overflow-hidden font-mono text-xs">
          {/* Terminal-style code animation */}
          <div className="text-success mb-1 animate-pulse">$ npm run build</div>
          <div className="text-text-muted mb-1">✓ Compiled successfully</div>
          <div className="text-text-muted mb-1">✓ Tests passed (42/42)</div>
          <div className="text-text-muted mb-1">✓ Linting complete</div>
          <div className="text-success animate-pulse">✓ Ready for deployment</div>
        </div>
      );
    case "04":
      return (
        <div className="w-full h-64 bg-bg-tertiary rounded-xl flex items-center justify-center relative overflow-hidden">
          {/* Metrics going up */}
          <div className="flex items-end gap-4 h-32">
            <div className="w-8 bg-accent/20 rounded-t animate-[grow_2s_ease-out_infinite]" style={{ height: "40%", animationDelay: "0s" }} />
            <div className="w-8 bg-accent/30 rounded-t animate-[grow_2s_ease-out_infinite]" style={{ height: "60%", animationDelay: "0.2s" }} />
            <div className="w-8 bg-accent/40 rounded-t animate-[grow_2s_ease-out_infinite]" style={{ height: "45%", animationDelay: "0.4s" }} />
            <div className="w-8 bg-accent/50 rounded-t animate-[grow_2s_ease-out_infinite]" style={{ height: "80%", animationDelay: "0.6s" }} />
            <div className="w-8 bg-accent rounded-t animate-[grow_2s_ease-out_infinite]" style={{ height: "100%", animationDelay: "0.8s" }} />
          </div>
        </div>
      );
    default:
      return null;
  }
}

export function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const steps = sectionRef.current?.querySelectorAll(".process-step");

      steps?.forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: step,
              start: "top 80%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-bg-secondary content-auto">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="mb-20">
          <SplitTextReveal
            as="h2"
            className="font-display text-[2.5rem] md:text-[4rem] font-bold leading-[1.05] mb-6"
          >
            How We Work
          </SplitTextReveal>
          <p className="font-body text-lg md:text-xl text-text-secondary max-w-2xl">
            A proven process refined over hundreds of projects. Transparent,
            collaborative, and focused on outcomes.
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-24">
          {processSteps.map((step, index) => (
            <div
              key={step.number}
              className={`process-step grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Text Content */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <span className="font-mono text-sm text-accent mb-4 block">
                  {step.number}
                </span>
                <h3 className="font-display text-3xl md:text-4xl font-bold mb-6">
                  {step.title}
                </h3>
                <p className="font-body text-lg text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Visual */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <ProcessVisual step={step.number} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
