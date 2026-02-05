import { Metadata } from "next";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { Badge } from "@/components/ui/Badge";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { projects } from "@/data";

export const metadata: Metadata = {
  title: "Our Work | Kreatech",
  description:
    "Explore our portfolio of web apps, mobile platforms, AI solutions, and digital products.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="mb-16">
          <Badge variant="outline" className="mb-6">
            {projects.length} Projects
          </Badge>
          <SplitTextReveal
            as="h1"
            className="font-display text-[3rem] md:text-[5rem] font-bold leading-[1.05] mb-6"
          >
            Our Work
          </SplitTextReveal>
          <p className="font-body text-lg md:text-xl text-text-secondary max-w-2xl">
            A selection of projects across web, mobile, AI, and beyond. Each one
            built to solve real problems and scale with our clients.
          </p>
        </div>

        {/* Project Grid with Filters */}
        <ProjectGrid />
      </div>
    </div>
  );
}
