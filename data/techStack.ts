export interface TechItem {
  name: string;
  icon: string;
  category: "framework" | "language" | "platform";
}

export const techStack: TechItem[] = [
  // Frameworks (Inner ring)
  { name: "React", icon: "react", category: "framework" },
  { name: "Next.js", icon: "nextjs", category: "framework" },
  { name: "Swift", icon: "swift", category: "framework" },
  { name: "Kotlin", icon: "kotlin", category: "framework" },
  { name: "Flutter", icon: "flutter", category: "framework" },

  // Languages (Middle ring)
  { name: "TypeScript", icon: "typescript", category: "language" },
  { name: "Python", icon: "python", category: "language" },
  { name: "Go", icon: "go", category: "language" },
  { name: "Rust", icon: "rust", category: "language" },
  { name: "SQL", icon: "database", category: "language" },

  // Platforms (Outer ring)
  { name: "AWS", icon: "aws", category: "platform" },
  { name: "Vercel", icon: "vercel", category: "platform" },
  { name: "Stripe", icon: "stripe", category: "platform" },
  { name: "Firebase", icon: "firebase", category: "platform" },
  { name: "Supabase", icon: "supabase", category: "platform" },
];

// For the hero marquee
export const marqueeLogos = [
  "React",
  "Next.js",
  "TypeScript",
  "Swift",
  "Kotlin",
  "Python",
  "TensorFlow",
  "Stripe",
  "AWS",
  "Figma",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Vercel",
];

// Stats for the stats section
export const stats = [
  { value: 200, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 99.8, suffix: "%", label: "Uptime SLA" },
  { value: 8, suffix: "", label: "Countries Served" },
];

// Process steps
export const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We dig into your business, users, and goals. No assumptions — just questions that matter.",
  },
  {
    number: "02",
    title: "Architecture",
    description:
      "We design the system before writing a line of code. Data models, API contracts, user flows — engineered for scale.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Rapid development in 2-week sprints. You see real progress every cycle, not just mockups.",
  },
  {
    number: "04",
    title: "Launch & Evolve",
    description:
      "We don't hand off and disappear. Monitoring, iteration, and optimization are part of the deal.",
  },
];
