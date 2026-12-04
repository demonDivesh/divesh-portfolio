export type ProjectVisualKind = "gateway" | "extension" | "tracker";

export interface Project {
  slug: string;
  title: string;
  period: string;
  stack: string[];
  description: string[];
  highlights: string[];
  visual: ProjectVisualKind;
  /** Repository URL. Leave empty until you have one; no link is invented. */
  github: string;
  /** Live demo URL. Leave empty and the "Live Demo" button is not rendered. */
  liveDemo: string;
}

export const projects: Project[] = [
  {
    slug: "api-gateway",
    title: "API Gateway & Distributed Rate Limiter",
    period: "January 2026 – February 2026",
    stack: ["Python", "FastAPI", "Redis", "JWT", "Docker"],
    description: [
      "Designed a centralized API Gateway using Python and FastAPI to route requests across multiple backend services with round-robin load balancing.",
      "Implemented Redis-based distributed rate limiting using the Token Bucket algorithm to enforce per-user and per-API-key request quotas.",
      "Integrated JWT authentication, request validation, service health checks, and HTTP 429 responses for secure and resilient API access.",
      "Added circuit-breaker mechanisms to improve availability during backend failures. Dockerized all services and validated behavior with concurrent API load testing.",
    ],
    highlights: [
      "Centralized API Gateway",
      "Redis-based distributed rate limiting",
      "Token Bucket algorithm",
      "Round-robin load balancing",
      "JWT authentication",
      "Circuit breaker",
      "Service health monitoring",
      "Docker Compose",
      "Concurrent API load testing",
    ],
    visual: "gateway",
    github: "https://github.com/demonDivesh/api-gateway-distributed-rate-limiter",
    liveDemo: "",
  },
  {
    slug: "claude-meter",
    title: "Claude Meter – Live Token Usage Estimator",
    period: "July 2026 – August 2026",
    stack: ["TypeScript", "React 18", "Vite", "Chrome Storage API", "Vitest", "ESLint", "Prettier"],
    description: [
      "Developed a Chrome and Brave browser extension that estimates Claude.ai token consumption and tracks conversation context growth.",
      "Engineered a client-side heuristic estimation engine with no external APIs, backend, or network requests.",
      "Stored usage data locally using the Chrome Storage API and built usage indicators in React.",
      "Wrote automated tests with Vitest and enforced code quality using ESLint and Prettier.",
    ],
    highlights: [
      "Manifest V3 extension",
      "Client-side heuristic estimation",
      "Chrome Storage API",
      "React-based usage indicators",
      "Vitest testing",
      "ESLint and Prettier",
    ],
    visual: "extension",
    github: "https://github.com/demonDivesh/Claude-Meter",
    liveDemo: "",
  },
  {
    slug: "dsa-tracker",
    title: "DSA Tracker",
    period: "November 2025 – December 2025",
    stack: ["Python", "FastAPI", "React/Next.js", "PostgreSQL", "Git", "GitHub"],
    description: [
      "Developed a full-stack application for tracking Data Structures and Algorithms practice and progress.",
      "Built the backend with FastAPI and PostgreSQL, exposing RESTful APIs consumed by a separately developed frontend.",
      "Structured frontend and backend as independent components, managed with Git and GitHub.",
    ],
    highlights: [
      "Full-stack application",
      "FastAPI backend",
      "PostgreSQL database",
      "RESTful API architecture",
      "Independent frontend and backend",
    ],
    visual: "tracker",
    github: "https://github.com/demonDivesh/dsa-tracker",
    liveDemo: "",
  },
];
