"use client";

import { cn } from "@/lib/utils";

interface FilterBarProps {
  categories: { value: string; label: string }[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export function FilterBar({
  categories,
  activeFilter,
  onFilterChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => onFilterChange(category.value)}
          className={cn(
            "px-5 py-2.5 rounded-full font-body text-sm font-medium transition-all duration-300",
            activeFilter === category.value
              ? "bg-accent text-white"
              : "bg-bg-secondary text-text-secondary hover:text-text-primary hover:bg-bg-tertiary"
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
