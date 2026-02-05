"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { GradientText } from "@/components/ui/GradientText";
import { ContactForm } from "@/components/forms/ContactForm";

gsap.registerPlugin(ScrollTrigger);

export function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-content",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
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

  return (
    <section ref={sectionRef} className="py-32 px-6 content-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left - Headline */}
          <div className="cta-content">
            <SplitTextReveal
              as="h2"
              className="font-display text-[2.5rem] md:text-[4rem] lg:text-[5rem] font-bold leading-[1.05] mb-6"
            >
              {"Let's build"}
            </SplitTextReveal>
            <h2 className="font-display text-[2.5rem] md:text-[4rem] lg:text-[5rem] font-bold leading-[1.05] mb-8">
              <GradientText>something</GradientText>
            </h2>
            <p className="font-body text-lg md:text-xl text-text-secondary max-w-md mb-8">
              Tell us about your project and we&apos;ll get back to you within
              24 hours.
            </p>

            {/* Direct Contact */}
            <div className="space-y-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-text-muted block mb-1">
                  Email
                </span>
                <a
                  href="mailto:hello@kreatech.com"
                  className="font-body text-lg hover:text-accent transition-colors"
                >
                  hello@kreatech.com
                </a>
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-text-muted block mb-1">
                  Phone
                </span>
                <a
                  href="tel:+1234567890"
                  className="font-body text-lg hover:text-accent transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="cta-content">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
