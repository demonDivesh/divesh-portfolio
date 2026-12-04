/**
 * Central place for personal details. Edit here; every section reads from this file.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const personal = {
  name: "Divesh Sharma",
  title: "Software Engineer | Backend & Full-Stack Development",
  shortTitle: "Software Engineer & Backend Developer",
  email: "divesh.sharma.bhardwaj@gmail.com",
  phone: "+91 86506-15340",
  phoneHref: "tel:+918650615340",
  github: "https://github.com/demonDivesh",
  githubUser: "demonDivesh",
  linkedin: "https://www.linkedin.com/in/-divesh-sharma/",
  resumeHref: "/resume.pdf",
  resumeFileName: "Divesh_Sharma_Resume.pdf",
  heroTags: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "Docker"],
  seoTitle: "Divesh Sharma | Software Engineer & Backend Developer",
  seoDescription:
    "Portfolio of Divesh Sharma, Computer Science Engineering student and aspiring Software Engineer specializing in Python, FastAPI, backend development, distributed systems, and modern web applications.",
} as const;

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;
