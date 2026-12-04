import { approach } from "@/data/experience";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EngineeringApproach() {
  return (
    <section aria-labelledby="approach-heading" className="border-t border-line bg-bg-2/40 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading id="approach-heading">Thinking beyond the interface.</SectionHeading>
        </Reveal>

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.07}>
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className="size-2 rounded-full bg-accent" />
                  <span className="h-px flex-1 bg-gradient-to-r from-line-strong to-transparent" />
                </div>
                <p className="mt-5 font-mono text-sm text-accent-2">0{i + 1}</p>
                <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-fg-2">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
