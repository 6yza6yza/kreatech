import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/data";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { Badge } from "@/components/ui/Badge";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Kreatech",
    };
  }

  return {
    title: `${project.title} | Kreatech`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  // Find next project for navigation
  const currentIndex = projects.findIndex((p) => p.id === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-end pb-16 pt-32 px-6">
        {/* Background Gradient */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `linear-gradient(135deg, ${project.color}40, transparent, ${project.color}10)`,
          }}
        />

        <div className="relative max-w-7xl mx-auto w-full">
          <ScrollReveal direction="up">
            {/* Category & Year */}
            <div className="flex items-center gap-4 mb-6">
              <Badge variant="outline">{project.category}</Badge>
              <span className="font-mono text-sm text-text-muted">
                {project.year}
              </span>
            </div>

            {/* Title */}
            <SplitTextReveal
              as="h1"
              className="font-display text-[3rem] md:text-[5rem] lg:text-[7rem] font-bold leading-[1.05] mb-8"
              trigger={false}
            >
              {project.title}
            </SplitTextReveal>

            {/* Description */}
            <p className="font-body text-xl md:text-2xl text-text-secondary max-w-3xl leading-relaxed">
              {project.longDescription || project.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Main Stat */}
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-center md:text-left">
                <div
                  className="font-display text-[4rem] md:text-[5rem] font-light leading-none mb-2"
                  style={{ color: project.color }}
                >
                  <AnimatedCounter
                    value={project.stats.metric.replace(/[^0-9.]/g, "")}
                    suffix={project.stats.metric.replace(/[0-9.]/g, "")}
                  />
                </div>
                <div className="font-mono text-xs uppercase tracking-wider text-text-muted">
                  {project.stats.label}
                </div>
              </div>
            </ScrollReveal>

            {/* Tech Stack */}
            <ScrollReveal direction="up" delay={0.2}>
              <div className="text-center md:text-left">
                <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-4">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full bg-bg-tertiary font-mono text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Year */}
            <ScrollReveal direction="up" delay={0.3}>
              <div className="text-center md:text-left">
                <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-4">
                  Year
                </h3>
                <div className="font-display text-3xl font-medium">
                  {project.year}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Project Image/Visual */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div
              className="aspect-video rounded-2xl overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${project.color}30, ${project.color}10, transparent)`,
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-mono text-sm text-text-muted">
                  Project Visual
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Challenge / Solution / Result */}
      {(project.challenge || project.solution || project.result) && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              {project.challenge && (
                <ScrollReveal direction="up" delay={0.1}>
                  <div>
                    <h3 className="font-display text-2xl font-bold mb-4">
                      The Challenge
                    </h3>
                    <p className="font-body text-text-secondary leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                </ScrollReveal>
              )}

              {project.solution && (
                <ScrollReveal direction="up" delay={0.2}>
                  <div>
                    <h3 className="font-display text-2xl font-bold mb-4">
                      Our Solution
                    </h3>
                    <p className="font-body text-text-secondary leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </ScrollReveal>
              )}

              {project.result && (
                <ScrollReveal direction="up" delay={0.3}>
                  <div>
                    <h3 className="font-display text-2xl font-bold mb-4">
                      The Result
                    </h3>
                    <p className="font-body text-text-secondary leading-relaxed">
                      {project.result}
                    </p>
                  </div>
                </ScrollReveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Next Project */}
      <section className="py-20 px-6 bg-bg-secondary">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <p className="font-mono text-xs uppercase tracking-wider text-text-muted mb-4">
              Next Project
            </p>
            <Link
              href={`/work/${nextProject.id}`}
              className="group block"
            >
              <h2 className="font-display text-[2.5rem] md:text-[4rem] font-bold leading-[1.05] group-hover:text-accent transition-colors">
                {nextProject.title}
                <span className="inline-block ml-4 transition-transform group-hover:translate-x-2">
                  →
                </span>
              </h2>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
