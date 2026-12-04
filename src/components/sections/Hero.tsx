import { ArrowDown, Download, Mail } from "lucide-react";
import { personal } from "@/data/personal";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HeroArchitecture } from "./HeroArchitecture";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <Container className="grid grid-cols-1 gap-14 pb-20 pt-28 sm:pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:pb-24 lg:pt-36">
        <div>
          <Reveal immediate>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-2">
              Hello, I&apos;m Divesh Sharma
            </p>
          </Reveal>

          <Reveal immediate delay={0.08}>
            <h1
              id="hero-heading"
              className="mt-6 text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
            >
              Engineering <span className="text-gradient">scalable systems</span>. Building software that
              matters.
            </h1>
          </Reveal>

          <Reveal immediate delay={0.16}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg-2">
              I&apos;m a Computer Science Engineering student and aspiring Software Engineer focused on
              backend engineering, distributed systems, and modern full-stack development. I enjoy
              designing reliable APIs, building scalable applications, and solving practical engineering
              problems.
            </p>
          </Reveal>

          <Reveal immediate delay={0.22}>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Core technologies">
              {personal.heroTags.map((tag) => (
                <li key={tag}>
                  <Badge>{tag}</Badge>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal immediate delay={0.28}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#projects" className="w-full sm:w-auto">
                Explore My Work
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </Button>
              <Button href={personal.resumeHref} download={personal.resumeFileName} variant="secondary" className="w-full sm:w-auto">
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </Button>
              <Button href="#contact" variant="ghost" className="w-full sm:w-auto">
                <Mail className="size-4" aria-hidden="true" />
                Let&apos;s Connect
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal immediate delay={0.2}>
          <HeroArchitecture />
        </Reveal>
      </Container>

      <div className="border-t border-line">
        <Container className="py-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-3">
            Computer Science Engineering · Class of 2027
          </p>
        </Container>
      </div>
    </section>
  );
}
