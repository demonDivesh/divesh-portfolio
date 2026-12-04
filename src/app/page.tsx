import { personal, siteUrl } from "@/data/personal";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { EngineeringApproach } from "@/components/sections/EngineeringApproach";
import { Experience } from "@/components/sections/Experience";
import { GithubSection } from "@/components/sections/GithubSection";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Software Engineer",
  url: siteUrl,
  email: `mailto:${personal.email}`,
  sameAs: [personal.github, personal.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Chandigarh University" },
  knowsAbout: ["Python", "FastAPI", "Distributed systems", "PostgreSQL", "Redis", "React", "Next.js"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <EngineeringApproach />
      <Experience />
      <GithubSection />
      <Contact />
    </>
  );
}
