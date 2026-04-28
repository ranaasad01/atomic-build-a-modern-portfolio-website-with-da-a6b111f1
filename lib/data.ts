export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: number;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: "Frontend" | "Backend" | "Tools & DevOps";
}

export const projects: Project[] = [
  {
    slug: "nexus-dashboard",
    title: "Nexus Dashboard",
    description:
      "A real-time analytics dashboard for SaaS businesses with live charts, user segmentation, and revenue tracking.",
    longDescription:
      "Nexus Dashboard is a comprehensive analytics platform built for modern SaaS companies. It provides real-time insights into user behavior, revenue metrics, and product engagement. The dashboard features interactive charts powered by Recharts, WebSocket-driven live updates, and a fully customizable widget system. Built with Next.js 14 and a PostgreSQL backend, it handles millions of events per day with sub-second query performance thanks to strategic indexing and Redis caching.",
    thumbnail: "/projects/nexus.png",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Recharts", "WebSocket"],
    liveUrl: "https://nexus-demo.vercel.app",
    githubUrl: "https://github.com/alexdev/nexus-dashboard",
    featured: true,
    year: 2024,
  },
  {
    slug: "aurora-ui",
    title: "Aurora UI",
    description:
      "An open-source React component library with 50+ accessible, themeable components and a Storybook playground.",
    longDescription:
      "Aurora UI is a production-ready React component library designed with accessibility and developer experience at its core. Every component follows WAI-ARIA guidelines, supports keyboard navigation, and ships with full TypeScript types. The library includes a powerful theming system built on CSS custom properties, allowing teams to match their brand in minutes. Aurora UI is tree-shakeable, weighing in at under 20KB gzipped for a typical import set.",
    thumbnail: "/projects/aurora.png",
    tags: ["React", "TypeScript", "Storybook", "Radix UI", "CSS Variables", "Rollup"],
    liveUrl: "https://aurora-ui.dev",
    githubUrl: "https://github.com/alexdev/aurora-ui",
    featured: true,
    year: 2024,
  },
  {
    slug: "orbit-cms",
    title: "Orbit CMS",
    description:
      "A headless CMS with a visual block editor, multi-tenant support, and a GraphQL API for content delivery.",
    longDescription:
      "Orbit CMS reimagines content management for the modern web. Its visual block editor lets content teams build rich pages without touching code, while developers consume content through a flexible GraphQL API. The multi-tenant architecture supports unlimited workspaces with isolated data, custom roles, and granular permissions. Orbit CMS integrates with popular CDNs for instant global delivery and supports webhooks for triggering downstream builds.",
    thumbnail: "/projects/orbit.png",
    tags: ["Node.js", "GraphQL", "MongoDB", "React", "AWS S3", "Docker"],
    liveUrl: "https://orbitcms.io",
    githubUrl: "https://github.com/alexdev/orbit-cms",
    featured: true,
    year: 2023,
  },
  {
    slug: "pulse-finance",
    title: "Pulse Finance",
    description:
      "A personal finance tracker with AI-powered spending insights, budget goals, and bank account sync.",
    longDescription:
      "Pulse Finance helps individuals take control of their money through intelligent automation. It connects to bank accounts via Plaid, automatically categorizes transactions using a fine-tuned ML model, and surfaces actionable insights about spending patterns. Users can set budget goals, track net worth over time, and receive weekly digest emails. The mobile-first PWA works offline and syncs seamlessly when connectivity is restored.",
    thumbnail: "/projects/pulse.png",
    tags: ["React Native", "Expo", "Plaid API", "Python", "FastAPI", "TensorFlow"],
    githubUrl: "https://github.com/alexdev/pulse-finance",
    featured: false,
    year: 2023,
  },
  {
    slug: "stellar-deploy",
    title: "Stellar Deploy",
    description:
      "A zero-config deployment CLI that packages and ships full-stack apps to any cloud provider in seconds.",
    longDescription:
      "Stellar Deploy abstracts away the complexity of cloud deployments. With a single command, it detects your framework, builds an optimized Docker image, provisions the necessary cloud resources, and deploys your application with zero downtime. It supports AWS, GCP, and Azure out of the box, and includes a GitHub Actions integration for automated CI/CD pipelines. The interactive CLI guides developers through environment variable management and custom domain setup.",
    thumbnail: "/projects/stellar.png",
    tags: ["Go", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "CLI"],
    githubUrl: "https://github.com/alexdev/stellar-deploy",
    featured: false,
    year: 2022,
  },
  {
    slug: "echo-chat",
    title: "Echo Chat",
    description:
      "An end-to-end encrypted messaging app with rooms, threads, file sharing, and voice notes.",
    longDescription:
      "Echo Chat is a privacy-first messaging platform built on the Signal Protocol for end-to-end encryption. It supports real-time messaging in rooms and threads, file sharing up to 100MB, and voice note recording. The backend is built on Elixir/Phoenix for massive concurrency, handling 100k+ simultaneous connections on a single node. Echo Chat features a clean, distraction-free UI and is available as a web app and desktop Electron application.",
    thumbnail: "/projects/echo.png",
    tags: ["Elixir", "Phoenix", "React", "WebRTC", "Signal Protocol", "Electron"],
    liveUrl: "https://echo-chat.app",
    githubUrl: "https://github.com/alexdev/echo-chat",
    featured: false,
    year: 2022,
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: "React / Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 92, category: "Frontend" },
  { name: "Tailwind CSS", level: 90, category: "Frontend" },
  { name: "Framer Motion", level: 82, category: "Frontend" },
  { name: "GraphQL (Client)", level: 78, category: "Frontend" },
  { name: "React Native", level: 72, category: "Frontend" },
  // Backend
  { name: "Node.js / Express", level: 88, category: "Backend" },
  { name: "PostgreSQL", level: 85, category: "Backend" },
  { name: "Python / FastAPI", level: 80, category: "Backend" },
  { name: "Redis", level: 75, category: "Backend" },
  { name: "GraphQL (Server)", level: 74, category: "Backend" },
  { name: "MongoDB", level: 70, category: "Backend" },
  // Tools
  { name: "Docker / Kubernetes", level: 80, category: "Tools & DevOps" },
  { name: "AWS / GCP", level: 76, category: "Tools & DevOps" },
  { name: "Git / GitHub Actions", level: 90, category: "Tools & DevOps" },
  { name: "Terraform", level: 65, category: "Tools & DevOps" },
  { name: "Figma", level: 72, category: "Tools & DevOps" },
  { name: "Vitest / Playwright", level: 78, category: "Tools & DevOps" },
];

export const socialLinks = {
  github: "https://github.com/alexdev",
  linkedin: "https://linkedin.com/in/alexdev",
  twitter: "https://twitter.com/alexdev",
  email: "alex@alexdev.io",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
