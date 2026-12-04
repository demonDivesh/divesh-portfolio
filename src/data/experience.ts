export interface TimelineEntry {
  kind: "Education" | "Training";
  title: string;
  subtitle?: string;
  period: string;
  detail?: string;
  highlights?: string[];
}

export const timeline: TimelineEntry[] = [
  {
    kind: "Education",
    title: "Chandigarh University",
    subtitle: "B.E. Computer Science and Engineering",
    period: "2023 – 2027",
    detail: "GPA: 6.89/10",
  },
  {
    kind: "Training",
    title: "IIT Kanpur",
    subtitle: "Summer Training Program: Python for Data Science. Trainee.",
    period: "June 2025 – August 2025",
    highlights: [
      "Data preprocessing and manipulation",
      "NumPy, Pandas, Matplotlib",
      "Regression, classification, and clustering using Scikit-learn",
      "Flask APIs and database connectivity",
      "Data-driven application development",
    ],
  },
  { kind: "Education", title: "CBSE Class 12", period: "2021 – 2022", detail: "Score: 6.44" },
  { kind: "Education", title: "CBSE Class 10", period: "2020 – 2021", detail: "Score: 7.55" },
];

export const approach = [
  {
    title: "Understand the problem",
    body: "Break complex requirements into smaller engineering challenges.",
  },
  {
    title: "Design the architecture",
    body: "Think about APIs, data flow, maintainability, and system boundaries.",
  },
  {
    title: "Build and validate",
    body: "Develop, test, debug, and improve implementations.",
  },
  {
    title: "Improve and scale",
    body: "Focus on reliability, clean code, and sustainable engineering decisions.",
  },
];
