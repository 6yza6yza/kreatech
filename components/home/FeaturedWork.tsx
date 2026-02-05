"use client";

import { useRef, useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { projects } from "@/data";

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <Link
      href={`/work/${project.id}`}
      className="group relative block w-[60vw] md:w-[50vw] h-[60vh] md:h-[70vh] flex-shrink-0 rounded-2xl overflow-hidden"
    >
      {/* Gradient Background (Placeholder for image) */}
      <div
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{
          background: `linear-gradient(135deg, ${project.color}40, ${project.color}10, transparent)`,
        }}
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-80" />

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        {/* Category */}
        <span className="font-mono text-xs uppercase tracking-wider text-text-muted mb-4">
          {project.category}
        </span>

        {/* Title */}
        <h3 className="font-display text-3xl md:text-4xl font-bold mb-4 group-hover:text-accent transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="font-body text-sm text-text-secondary max-w-md mb-6 line-clamp-2">
          {project.description}
        </p>

        {/* Stats */}
        <div className="flex items-baseline gap-2">
          <span
            className="font-display text-3xl font-light"
            style={{ color: project.color }}
          >
            {project.stats.metric}
          </span>
          <span className="font-body text-sm text-text-muted">
            {project.stats.label}
          </span>
        </div>

        {/* View Project Label (appears on hover) */}
        <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="font-body text-sm font-medium flex items-center gap-2">
            View project
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function FeaturedWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // useLayoutEffect ensures GSAP unpins elements synchronously
  // BEFORE React tries to remove DOM nodes on unmount
  useLayoutEffect(() => {
    if (!sectionRef.current || !scrollContainerRef.current) return;

    const ctx = gsap.context(() => {
      const scrollContainer = scrollContainerRef.current;
      if (!scrollContainer) return;

      const scrollWidth = scrollContainer.scrollWidth - window.innerWidth;

      gsap.to(scrollContainer, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden content-auto">
      {/* Section Header */}
      <div className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <SplitTextReveal
            as="h2"
            className="font-display text-[2.5rem] md:text-[4rem] font-bold leading-[1.05] mb-6"
          >
            Selected Projects
          </SplitTextReveal>
          <p className="font-body text-lg md:text-xl text-text-secondary max-w-2xl">
            A selection of our recent work across industries and technologies.
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-8 px-6 pb-20"
        style={{ width: "fit-content" }}
      >
        {/* Spacer */}
        <div className="w-[10vw] flex-shrink-0" />

        {/* Project Cards */}
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}

        {/* End Spacer */}
        <div className="w-[10vw] flex-shrink-0" />
      </div>
    </section>
  );
}
