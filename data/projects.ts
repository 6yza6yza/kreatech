export interface Project {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  description: string;
  longDescription?: string;
  image: string;
  tech: string[];
  color: string;
  year: string;
  stats: {
    metric: string;
    label: string;
  };
  challenge?: string;
  solution?: string;
  result?: string;
}

export const projects: Project[] = [
  {
    id: "flavora",
    title: "Flavora",
    category: "Ordering System · Mobile App",
    categorySlug: "ordering",
    description:
      "Complete restaurant ordering ecosystem — QR menu, mobile app, kitchen display, and delivery management for a 12-location restaurant chain.",
    longDescription:
      "Flavora is a comprehensive restaurant technology platform that transforms how restaurants manage orders. The system includes a customer-facing QR-based menu, native mobile apps for iOS and Android, a real-time kitchen display system, and an integrated delivery management dashboard. Built for a rapidly expanding restaurant chain with 12 locations across 3 cities.",
    image: "/projects/flavora.jpg",
    tech: ["React Native", "Node.js", "Socket.io", "Stripe", "PostgreSQL"],
    color: "#F97316",
    year: "2025",
    stats: { metric: "40%", label: "faster order processing" },
    challenge:
      "The client needed to reduce order errors and speed up service across multiple locations while maintaining a consistent brand experience.",
    solution:
      "We built a unified platform that connects customers, kitchen staff, and delivery drivers in real-time. The QR menu eliminates manual order taking, while the KDS ensures accurate preparation.",
    result:
      "Order accuracy improved to 99.2%, average service time decreased by 40%, and the platform now processes over 5,000 orders daily.",
  },
  {
    id: "nexus-erp",
    title: "Nexus ERP",
    category: "B2B Platform · AI",
    categorySlug: "b2b",
    description:
      "Enterprise resource planning platform with AI-powered forecasting, automated workflows, and real-time analytics for manufacturing.",
    longDescription:
      "Nexus ERP is a next-generation enterprise resource planning system designed specifically for mid-size manufacturing companies. It combines traditional ERP functionality with cutting-edge AI capabilities for demand forecasting, predictive maintenance, and automated workflow optimization.",
    image: "/projects/nexus.jpg",
    tech: ["Next.js", "Python", "TensorFlow", "PostgreSQL", "Redis"],
    color: "#6366F1",
    year: "2025",
    stats: { metric: "3x", label: "productivity increase" },
    challenge:
      "Legacy ERP systems were creating bottlenecks, and manual forecasting led to overstock and stockout situations costing millions annually.",
    solution:
      "We developed a modern ERP with AI-driven demand forecasting that analyzes historical data, market trends, and seasonal patterns to predict inventory needs with 94% accuracy.",
    result:
      "Inventory holding costs reduced by 35%, production scheduling efficiency improved 3x, and the platform saved the client $2.4M in the first year.",
  },
  {
    id: "cartly",
    title: "Cartly",
    category: "E-Commerce · Web App",
    categorySlug: "ecommerce",
    description:
      "Headless commerce platform powering 200+ stores with custom storefronts, real-time inventory, and AI product recommendations.",
    longDescription:
      "Cartly is a headless e-commerce platform that enables brands to build unique shopping experiences without sacrificing operational efficiency. The platform provides a powerful API-first backend, real-time inventory synchronization across channels, and an AI recommendation engine that personalizes the shopping experience.",
    image: "/projects/cartly.jpg",
    tech: ["Next.js", "Shopify API", "OpenAI", "Redis", "Vercel"],
    color: "#10B981",
    year: "2024",
    stats: { metric: "180%", label: "conversion rate lift" },
    challenge:
      "E-commerce brands were limited by rigid platform templates and generic product recommendations that failed to convert.",
    solution:
      "We created a flexible headless architecture that lets brands own their frontend while leveraging our AI-powered recommendation engine trained on behavioral data.",
    result:
      "Stores on Cartly see an average 180% lift in conversion rates, with the AI recommendations driving 34% of total revenue.",
  },
  {
    id: "pulsepos",
    title: "PulsePOS",
    category: "POS System · Hardware",
    categorySlug: "pos",
    description:
      "Next-gen point of sale combining custom hardware with cloud software — offline-capable, blazing fast, designed for high-volume retail.",
    longDescription:
      "PulsePOS is a complete point-of-sale solution that combines custom-designed hardware terminals with cloud-based software. Built for high-volume retail environments, the system processes transactions in under 2 seconds and works seamlessly offline, syncing when connectivity returns.",
    image: "/projects/pulsepos.jpg",
    tech: ["Electron", "React", "SQLite", "Stripe Terminal", "Go"],
    color: "#F43F5E",
    year: "2025",
    stats: { metric: "<2s", label: "average transaction time" },
    challenge:
      "Existing POS systems were slow, unreliable during internet outages, and couldn't handle peak-hour transaction volumes.",
    solution:
      "We designed custom hardware optimized for speed and reliability, with software that prioritizes offline-first architecture and local-first data processing.",
    result:
      "Transaction speed improved to under 2 seconds, zero lost sales during outages, and the system handles 500+ transactions per hour per terminal.",
  },
  {
    id: "visionai",
    title: "VisionAI Lab",
    category: "AI Solution · Computer Vision",
    categorySlug: "ai",
    description:
      "Quality inspection system using custom computer vision models — detects defects on manufacturing lines with 99.4% accuracy in real-time.",
    longDescription:
      "VisionAI Lab is an industrial computer vision platform that automates quality inspection on manufacturing lines. Using custom-trained deep learning models, the system detects product defects in real-time, categorizes them, and triggers automated sorting — all while running on edge devices for minimal latency.",
    image: "/projects/visionai.jpg",
    tech: ["Python", "PyTorch", "FastAPI", "NVIDIA Jetson", "React"],
    color: "#8B5CF6",
    year: "2025",
    stats: { metric: "99.4%", label: "defect detection accuracy" },
    challenge:
      "Manual quality inspection was slow, inconsistent, and couldn't keep pace with production line speeds. Defective products were reaching customers.",
    solution:
      "We developed custom computer vision models trained on the client's specific products, deployed on edge devices for real-time inference at 60fps.",
    result:
      "Detection accuracy reached 99.4%, inspection throughput increased 10x, and customer returns due to defects dropped by 87%.",
  },
  {
    id: "studio27",
    title: "Studio 27",
    category: "Portfolio · Web App",
    categorySlug: "portfolio",
    description:
      "Architecture portfolio website with editorial design, horizontal scroll galleries, and smooth page transitions — built to showcase physical spaces digitally.",
    longDescription:
      "Studio 27 is a portfolio website for an award-winning architecture firm. The site features editorial-inspired layouts, horizontal scroll project galleries, smooth page transitions, and a custom CMS for easy content management. Every interaction is designed to reflect the precision and elegance of the firm's architectural work.",
    image: "/projects/studio27.jpg",
    tech: ["Next.js", "Motion", "Tailwind CSS", "TypeScript", "Sanity"],
    color: "#C2410C",
    year: "2025",
    stats: { metric: "98", label: "Lighthouse performance score" },
    challenge:
      "The firm needed a website that matched the quality of their architectural work while remaining easy to update with new projects.",
    solution:
      "We designed a minimal, editorial layout with dramatic typography and smooth animations, backed by a user-friendly CMS that non-technical staff can manage.",
    result:
      "The site achieved a 98 Lighthouse score, won an Awwwards Honorable Mention, and client inquiries increased by 65%.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.id === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "all") return projects;
  return projects.filter((project) => project.categorySlug === category);
}
