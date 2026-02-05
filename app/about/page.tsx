import { Metadata } from "next";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GradientText } from "@/components/ui/GradientText";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "About Us | Kreatech",
  description:
    "Learn about Kreatech - a technology studio building digital products that move businesses forward.",
};

const values = [
  {
    title: "Technical Excellence",
    description:
      "We write clean, maintainable code that stands the test of time. No shortcuts, no technical debt.",
    icon: "code",
  },
  {
    title: "User-Centered Design",
    description:
      "Every pixel and interaction is designed with your users in mind. Beautiful interfaces that just work.",
    icon: "design",
  },
  {
    title: "Transparent Partnership",
    description:
      "No black boxes. You'll always know where your project stands and why we're making the decisions we make.",
    icon: "partnership",
  },
  {
    title: "Results That Matter",
    description:
      "We measure success by your success. Revenue, conversions, efficiency - the metrics that actually matter.",
    icon: "results",
  },
];

const timeline = [
  {
    year: "2019",
    title: "Founded",
    description: "Started as a two-person team with a vision to build better digital products.",
  },
  {
    year: "2020",
    title: "First Major Client",
    description: "Delivered our first enterprise project - a complete ERP system overhaul.",
  },
  {
    year: "2021",
    title: "Team Expansion",
    description: "Grew to 15 engineers and designers. Opened our first dedicated office.",
  },
  {
    year: "2022",
    title: "AI Integration",
    description: "Launched our AI solutions practice. Built custom ML pipelines for manufacturing.",
  },
  {
    year: "2023",
    title: "100 Projects",
    description: "Reached the milestone of 100 delivered projects across 6 countries.",
  },
  {
    year: "2024",
    title: "Today",
    description: "A team of 30+ building the future of digital products. And we're just getting started.",
  },
];

function ValueIcon({ icon }: { icon: string }) {
  const iconClass = "w-8 h-8";

  switch (icon) {
    case "code":
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
    case "design":
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      );
    case "partnership":
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      );
    case "results":
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <Badge variant="outline" className="mb-6">
            About Us
          </Badge>
          <SplitTextReveal
            as="h1"
            className="font-display text-[3rem] md:text-[5rem] lg:text-[6rem] font-bold leading-[1.05] mb-8"
          >
            We build digital products
          </SplitTextReveal>
          <h2 className="font-display text-[3rem] md:text-[5rem] lg:text-[6rem] font-bold leading-[1.05] mb-8">
            that <GradientText>actually work.</GradientText>
          </h2>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6 bg-bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                  Technology that moves.
                </h2>
                <div className="space-y-4 font-body text-lg text-text-secondary leading-relaxed">
                  <p>
                    Kreatech started with a simple belief: technology should feel
                    alive, not sterile. Too many digital products are built by
                    people who treat code as a commodity. We treat it as a craft.
                  </p>
                  <p>
                    We&apos;re engineers, designers, and problem-solvers who believe
                    the best software comes from understanding the business it
                    serves. We don&apos;t just write code - we architect systems that
                    scale, design interfaces that delight, and build products
                    that move businesses forward.
                  </p>
                  <p>
                    From startups launching their first product to enterprises
                    modernizing legacy systems, we bring the same dedication:
                    technical excellence, transparent communication, and a
                    relentless focus on results.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="aspect-square rounded-2xl bg-bg-tertiary flex items-center justify-center">
                <span className="font-mono text-sm text-text-muted">Team Photo</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              What We Believe
            </h2>
            <p className="font-body text-lg text-text-secondary mb-12 max-w-2xl">
              Our values aren&apos;t just words on a wall. They guide every decision
              we make and every line of code we write.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} direction="up" delay={index * 0.1}>
                <div className="p-8 rounded-2xl bg-bg-secondary border border-border-subtle hover:border-accent transition-colors">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                    <ValueIcon icon={value.icon} />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3">
                    {value.title}
                  </h3>
                  <p className="font-body text-text-secondary leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6 bg-bg-secondary">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Our Journey
            </h2>
            <p className="font-body text-lg text-text-secondary mb-12 max-w-2xl">
              From a two-person team to a full-service technology studio.
            </p>
          </ScrollReveal>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border-subtle" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <ScrollReveal
                  key={item.year}
                  direction={index % 2 === 0 ? "left" : "right"}
                  delay={index * 0.1}
                >
                  <div
                    className={`relative flex items-center ${
                      index % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Content */}
                    <div
                      className={`w-full md:w-1/2 pl-8 md:pl-0 ${
                        index % 2 === 0 ? "md:pl-12" : "md:pr-12"
                      }`}
                    >
                      <span className="font-mono text-sm text-accent mb-2 block">
                        {item.year}
                      </span>
                      <h3 className="font-display text-xl font-bold mb-2">
                        {item.title}
                      </h3>
                      <p className="font-body text-text-secondary">
                        {item.description}
                      </p>
                    </div>

                    {/* Dot */}
                    <div className="absolute left-0 md:left-1/2 w-3 h-3 rounded-full bg-accent -translate-x-1/2" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <ScrollReveal direction="up">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ready to build something together?
            </h2>
            <p className="font-body text-lg text-text-secondary mb-8 max-w-xl mx-auto">
              Let&apos;s talk about your project and see how we can help.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-hover text-white font-body font-semibold rounded-full transition-all hover:glow-accent"
            >
              Start a conversation
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
