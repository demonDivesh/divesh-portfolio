import { Binary, CodeXml, Database, LayoutTemplate, Server, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups, type SkillIcon } from "@/data/skills";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<SkillIcon, LucideIcon> = {
  languages: CodeXml,
  backend: Server,
  frontend: LayoutTemplate,
  databases: Database,
  tools: Wrench,
  concepts: Binary,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-t border-line py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading id="skills-heading" description="The languages, frameworks and tools I use to build and ship software.">
            Technical skills.
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.08} className="mt-14">
          <dl className="divide-y divide-line border-y border-line">
            {skillGroups.map((group) => {
              const Icon = icons[group.icon];
              return (
                <div
                  key={group.title}
                  className="group grid gap-4 py-6 transition-colors hover:bg-white/[0.015] md:grid-cols-[16rem_1fr] md:items-center md:px-3"
                >
                  <dt className="flex items-center gap-3 font-display text-lg font-medium">
                    <Icon className="size-5 text-accent transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    {group.title}
                  </dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item}>
                          <Badge className="px-3 py-1.5 text-[13px] text-fg">{item}</Badge>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              );
            })}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
