import { Check, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { personal } from "@/data/personal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ project, reverse }: { project: Project; reverse?: boolean }) {
  const hasRepo = project.github.trim() !== "";
  const hasDemo = project.liveDemo.trim() !== "";

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <div className={cn("min-w-0", reverse ? "lg:order-2" : "lg:order-1")}>
        <ProjectVisual kind={project.visual} />
      </div>

      <div className={cn("min-w-0", reverse ? "lg:order-1" : "lg:order-2")}>
        <p className="font-mono text-xs text-accent-2">{project.period}</p>
        <h3 id={`${project.slug}-title`} className="mt-3 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight">
          {project.title}
        </h3>

        <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-fg-2">
          {project.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm text-fg sm:grid-cols-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-accent-2" aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.stack.map((s) => (
            <li key={s}>
              <Badge>{s}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          {hasDemo ? (
            <Button href={project.liveDemo} external>
              <ExternalLink className="size-4" aria-hidden="true" />
              Live Demo
            </Button>
          ) : null}
          <Button href={hasRepo ? project.github : personal.github} external variant={hasDemo ? "secondary" : "primary"}>
            <GithubIcon className="size-4" />
            {hasRepo ? "View source" : "GitHub profile"}
          </Button>
        </div>
      </div>
    </article>
  );
}
