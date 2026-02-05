"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Project } from "@/data";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  // Vary card sizes for masonry effect
  const isLarge = index % 3 === 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link
        href={`/work/${project.id}`}
        className={`group relative block rounded-2xl overflow-hidden ${
          isLarge ? "aspect-[4/3]" : "aspect-square"
        }`}
      >
        {/* Background Gradient (Placeholder) */}
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{
            background: `linear-gradient(135deg, ${project.color}50, ${project.color}20, transparent)`,
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-bg-primary/50 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <span className="font-mono text-xs text-text-muted mb-2">
            {project.year} · {project.categorySlug.toUpperCase()}
          </span>
          <h3 className="font-display text-2xl font-bold mb-2 group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="font-body text-sm text-text-secondary line-clamp-2">
            {project.description}
          </p>

          {/* Arrow */}
          <div className="mt-4 flex items-center gap-2 text-text-muted group-hover:text-accent transition-colors">
            <span className="font-body text-sm font-medium">View project</span>
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
