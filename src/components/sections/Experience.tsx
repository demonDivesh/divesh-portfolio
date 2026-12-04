import { timeline } from "@/data/experience";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-t border-line py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            id="experience-heading"
            description="Formal education and academic training. The IIT Kanpur program was a summer training course, not employment."
          >
            Education and training.
          </SectionHeading>
        </Reveal>

        <ol className="relative mt-14 max-w-3xl border-l border-line-strong pl-8 sm:pl-10">
          {timeline.map((entry, i) => (
            <li key={entry.title} className="relative pb-12 last:pb-0">
              <Reveal delay={Math.min(i, 3) * 0.05}>
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.45rem] top-2 size-3 rounded-full border-2 border-accent bg-bg sm:-left-[3.2rem]"
                />
                <p className="font-mono text-xs text-accent-2">
                  {entry.period}
                  <span className="mx-2 text-fg-3">/</span>
                  <span className="text-fg-3">{entry.kind}</span>
                </p>
                <h3 className="mt-2 text-2xl font-semibold">{entry.title}</h3>
                {entry.subtitle ? <p className="mt-1 text-fg-2">{entry.subtitle}</p> : null}
                {entry.detail ? <p className="mt-2 font-mono text-sm text-fg">{entry.detail}</p> : null}
                {entry.highlights ? (
                  <ul className="mt-4 space-y-2 text-[15px] text-fg-2">
                    {entry.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
