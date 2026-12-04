/**
 * Fallback repositories shown if the GitHub public API cannot be reached.
 * Add a `url` once a repository is public; entries without one render as plain text.
 */
export interface RepoCard {
  name: string;
  description: string;
  language: string;
  url?: string;
}

/** Repository names to leave out of the live list (case-insensitive). Remove a name to show it again. */
export const hiddenRepos: string[] = ["notes--app", "notes--app-divine", "git-demio"];

export const fallbackRepos: RepoCard[] = [
  {
    name: "API Gateway & Distributed Rate Limiter",
    description: "FastAPI gateway with Redis token-bucket rate limiting, JWT auth and circuit breaking.",
    language: "Python",
    url: "https://github.com/demonDivesh/api-gateway-distributed-rate-limiter",
  },
  {
    name: "Claude Meter",
    description: "Browser extension that estimates Claude.ai token usage with a client-side heuristic.",
    language: "TypeScript",
    url: "https://github.com/demonDivesh/Claude-Meter",
  },
  {
    name: "DSA Tracker",
    description: "Full-stack tracker for data structures and algorithms practice.",
    language: "Python",
    url: "https://github.com/demonDivesh/dsa-tracker",
  },
];
