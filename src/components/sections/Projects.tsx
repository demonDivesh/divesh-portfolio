import { projects } from "@/data/projects";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-line bg-bg-2/40 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            id="projects-heading"
            description="Three projects covering API infrastructure, browser tooling and full-stack development."
          >
            Selected work. Real engineering.
          </SectionHeading>
        </Reveal>

        <div className="mt-16 divide-y divide-line sm:mt-20">
          {projects.map((project, i) => (
            <Reveal key={project.slug} className="py-14 first:pt-0 last:pb-0 sm:py-20 sm:first:pt-0">
              <ProjectCard project={project} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
