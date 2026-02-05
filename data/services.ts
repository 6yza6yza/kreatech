export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  tech: string[];
  icon: string;
}

export const services: Service[] = [
  {
    id: "web",
    number: "01",
    title: "Web Development",
    description:
      "Full-stack web applications that scale from startup to enterprise. Fast, accessible, and built with modern frameworks.",
    tech: ["React", "Next.js", "Node.js", "TypeScript"],
    icon: "web",
  },
  {
    id: "mobile",
    number: "02",
    title: "Mobile Applications",
    description:
      "Native and cross-platform mobile apps that feel right at home on any device. iOS, Android, or both.",
    tech: ["React Native", "Swift", "Kotlin", "Flutter"],
    icon: "mobile",
  },
  {
    id: "ai",
    number: "03",
    title: "AI Solutions",
    description:
      "Custom AI integrations that actually solve problems. From chatbots to computer vision to ML pipelines.",
    tech: ["Python", "TensorFlow", "OpenAI", "LangChain"],
    icon: "ai",
  },
  {
    id: "ecommerce",
    number: "04",
    title: "E-Commerce",
    description:
      "Custom storefronts and headless commerce platforms that convert. Payments, inventory, and fulfillment handled.",
    tech: ["Shopify", "Stripe", "Next.js", "Medusa"],
    icon: "ecommerce",
  },
  {
    id: "b2b",
    number: "05",
    title: "B2B Platforms",
    description:
      "Enterprise portals, CRM systems, and workflow automation that make teams more productive.",
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    icon: "b2b",
  },
  {
    id: "pos",
    number: "06",
    title: "POS Systems",
    description:
      "Point of sale solutions that are fast, reliable, and work offline. Hardware and software, end to end.",
    tech: ["Electron", "React", "Stripe Terminal", "SQLite"],
    icon: "pos",
  },
  {
    id: "ordering",
    number: "07",
    title: "Ordering Systems",
    description:
      "Online ordering, delivery management, and kitchen displays. QR menus to driver tracking, all connected.",
    tech: ["React Native", "Socket.io", "Node.js", "Maps API"],
    icon: "ordering",
  },
  {
    id: "portfolio",
    number: "08",
    title: "Portfolio Apps",
    description:
      "Custom portfolio sites and product showcases that make first impressions count. Like this one.",
    tech: ["Next.js", "Three.js", "GSAP", "Motion"],
    icon: "portfolio",
  },
];
