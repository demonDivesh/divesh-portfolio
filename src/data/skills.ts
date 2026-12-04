export type SkillIcon = "languages" | "backend" | "frontend" | "databases" | "tools" | "concepts";

export interface SkillGroup {
  title: string;
  icon: SkillIcon;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { title: "Programming languages", icon: "languages", items: ["Python", "C++", "TypeScript"] },
  { title: "Backend", icon: "backend", items: ["FastAPI", "Flask", "REST APIs", "JWT Authentication"] },
  { title: "Frontend", icon: "frontend", items: ["React.js", "Next.js", "HTML", "CSS"] },
  { title: "Databases", icon: "databases", items: ["PostgreSQL", "MySQL"] },
  {
    title: "Tools",
    icon: "tools",
    items: ["Redis", "Docker", "Git", "GitHub", "Vite", "Vitest", "ESLint", "Prettier"],
  },
  {
    title: "Core concepts",
    icon: "concepts",
    items: ["Data Structures and Algorithms", "Software Design Principles"],
  },
];
