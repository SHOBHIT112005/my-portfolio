export interface Project {
  title: string;
  subtitle: string;
  excerpt: string;
  stack: string[];
  highlights?: string[];
  repo: string;
  /** Deployed site, if there is one - the project title links here instead of the repo. */
  live?: string;
  category: string;
  categoryColor: string;
  image?: string;
  /** Use "contain" for logos/artwork that must not be cropped; screenshots default to "cover". */
  imageFit?: "cover" | "contain";
  featured?: boolean;
  number: string;
  year: string;
}

export const projects: Project[] = [
  {
    title: "TechNest",
    subtitle: "Full Stack E-Commerce Platform",
    excerpt:
      "A decoupled storefront with a Next.js 16 frontend and a Go (Gin) REST API - 25+ products across 4 categories with filtering, search, and pagination. Stripe checkout with webhook verification handles 100+ concurrent orders end to end in under 3 seconds.",
    stack: ["Next.js 16", "Go (Gin)", "PostgreSQL", "Redis", "Stripe", "Docker"],
    highlights: [
      "Redis cart caching cut database reads by ~60% across 5,000+ daily operations",
      "4 services (frontend, API, database, cache) containerized for 1-command deploys",
      "JWT auth with HTTP-only cookies and role-based access for 500+ users",
      "OpenRouter AI chatbot recommends across all 25+ products in under 2s",
    ],
    repo: "https://github.com/SHOBHIT112005/TechNest",
    live: "https://tech-nest-alpha.vercel.app",
    category: "Full Stack",
    categoryColor: "var(--accent)",
    image: "/images/technest.png",
    featured: true,
    number: "01",
    year: "2026",
  },
  {
    title: "Cognito",
    subtitle: "AI-Powered Learning Management System",
    excerpt:
      "A course platform built on React 19 with 50+ Shadcn/UI components, a Node.js REST API, and MongoDB. RTK Query deduplication removed 40% of redundant API calls and cut page loads by 30%.",
    stack: ["React 19", "Node.js", "MongoDB", "RTK Query", "Cloudinary", "Ollama"],
    highlights: [
      "60+ integration test cases across 15+ endpoints, 85% coverage",
      "Cloudinary storage for 100+ images and 50+ video lectures",
      "Role-based access for 2 user types via JWT and HTTP-only cookies",
      "Ollama-powered assistant recommends from 50+ courses",
    ],
    repo: "https://github.com/SHOBHIT112005/Cognito",
    category: "Full Stack",
    categoryColor: "var(--cool)",
    image: "/images/cognito.png",
    imageFit: "contain",
    featured: true,
    number: "02",
    year: "2026",
  },
  {
    title: "Vetan",
    subtitle: "Multi-Tenant Payroll Platform",
    excerpt:
      "Payroll for small teams in India that explains every line of a payslip. A pure, versioned rules engine works out income tax, PF and ESI, a second person approves, and row-level security keeps every customer apart. Backed by 2,100+ automated tests.",
    stack: ["TypeScript", "React 19", "Fastify", "PostgreSQL", "Docker", "Three.js", "Astro"],
    repo: "https://github.com/SHOBHIT112005/Vetan",
    live: "https://vetan-launch-website.vercel.app",
    category: "Full Stack",
    categoryColor: "var(--accent)",
    image: "/images/vetan.jpg",
    number: "03",
    year: "2026",
  },
  {
    title: "Asset Management App",
    subtitle: "Enterprise Platform with an AI Admin Agent",
    excerpt:
      "Blazor Server on .NET 10 with a Python FastAPI microservice, built in Clean Architecture across Domain, Application, Infrastructure, and Web layers. A Gemini-powered admin agent turns plain English into structured filtering rules.",
    stack: ["Blazor Server", ".NET 10", "SQL Server", "EF Core", "Dapper", "Gemini"],
    highlights: [
      "20+ repository and service abstractions following SOLID principles",
      "Pydantic validation plus LLM-as-a-Judge evaluation pipelines",
      "Full CRUD for Employee and Asset modules with lifecycle status management",
    ],
    repo: "https://github.com/SHOBHIT112005/AssetManagementApp",
    category: "Enterprise",
    categoryColor: "var(--purple)",
    number: "04",
    year: "2026",
  },
  {
    title: "Gambare Companion",
    subtitle: "Live2D Coding Partner for VS Code",
    excerpt:
      "A VS Code extension that puts an animated Live2D character in your editor. She reacts to syntax errors, fixed builds, and idle time with Voicevox-synthesised, lip-synced Japanese voice lines and bilingual subtitles.",
    stack: ["TypeScript", "WebGL", "Live2D", "Voicevox", "VS Code API"],
    repo: "https://github.com/SHOBHIT112005/Gambare-Companion",
    category: "Tooling",
    categoryColor: "var(--hot)",
    image: "/images/gambare.png",
    imageFit: "contain",
    number: "05",
    year: "2026",
  },
  {
    title: "Productivity Guardian",
    subtitle: "Offline-First Windows Desktop App",
    excerpt:
      "Not another todo list - it guards your focus. Tracks daily tasks by priority, generates weekly progress reports, and stops you leaving the desk with critical work unfinished.",
    stack: ["C#", ".NET", "Desktop UI", "Local storage"],
    repo: "https://github.com/SHOBHIT112005/Productivity-Guardian",
    category: "Desktop",
    categoryColor: "var(--warm)",
    number: "06",
    year: "2025",
  },
  {
    title: "Apple iPhone Website",
    subtitle: "3D Product Page Recreation",
    excerpt:
      "A rebuild of Apple's iPhone 15 Pro page - a real-time 3D model you can rotate and recolour, driven by scroll-timed GSAP sequences and a custom video playback scrubber.",
    stack: ["React", "Three.js", "GSAP", "Tailwind CSS"],
    repo: "https://github.com/SHOBHIT112005/Apple-iPhone-Website",
    category: "Frontend",
    categoryColor: "var(--cool)",
    image: "/images/apple-iphone.png",
    number: "07",
    year: "2025",
  },
  {
    title: "Sorting Visualizer",
    subtitle: "Real-Time Algorithm Visualisation",
    excerpt:
      "An SFML desktop app that animates bubble, insertion, merge, and heap sort step by step - colour-coded for comparisons, sorted regions, and untouched elements, with adjustable array size.",
    stack: ["C++", "SFML", "Algorithms"],
    repo: "https://github.com/SHOBHIT112005/Sorting-Visualizer",
    category: "Systems",
    categoryColor: "var(--purple)",
    image: "/images/sorting-visualizer.png",
    number: "08",
    year: "2024",
  },
];
