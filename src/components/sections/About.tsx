import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Terminal, type TerminalLine } from "@/components/ui/Terminal";
import { Reveal } from "@/components/ui/Reveal";

const lines: TerminalLine[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "divesh-sharma, backend & full-stack" },
  { kind: "cmd", text: "cat focus.txt" },
  { kind: "out", text: "rest-apis  auth  postgres  redis  docker" },
  { kind: "cmd", text: "docker compose up" },
  { kind: "out", text: "gateway, redis, services: running" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line py-24 sm:py-32">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading id="about-heading">
              More than writing code. Understanding how systems work.
            </SectionHeading>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 hidden max-w-md lg:block">
            <Terminal title="~/divesh" lines={lines} />
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="space-y-6 text-lg leading-[1.75] text-fg-2">
            <p className="text-xl text-fg">
              I&apos;m Divesh Sharma, a Computer Science Engineering student at Chandigarh University,
              graduating in 2027, with a strong interest in backend engineering and scalable software
              development.
            </p>
            <p>
              I work primarily with Python, FastAPI, and modern frontend technologies like React and
              Next.js. My experience includes developing REST APIs, implementing JWT authentication,
              working with PostgreSQL and Redis, and containerizing applications using Docker.
            </p>
            <p>
              I enjoy solving engineering problems, understanding how systems work behind the scenes, and
              building applications that are reliable, maintainable, and practical.
            </p>
            <p>
              My goal is to grow as a Software Engineer by working on challenging engineering problems
              and contributing to impactful products.
            </p>
          </div>
          <div className="mt-10 lg:hidden">
            <Terminal title="~/divesh" lines={lines} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
