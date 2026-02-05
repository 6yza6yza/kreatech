"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FilterBar } from "./FilterBar";
import { ProjectCard } from "./ProjectCard";
import { getProjectsByCategory } from "@/data";

const categories = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "ai", label: "AI" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "b2b", label: "B2B" },
  { value: "pos", label: "POS" },
  { value: "ordering", label: "Ordering" },
  { value: "portfolio", label: "Portfolio" },
];

export function ProjectGrid() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = getProjectsByCategory(activeFilter);

  return (
    <div>
      {/* Filter Bar */}
      <div className="mb-12">
        <FilterBar
          categories={categories}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
      </div>

      {/* Project Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="sync">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      <AnimatePresence>
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-20"
          >
            <p className="font-body text-text-muted">
              No projects found in this category.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
