import { Mail, Phone } from "lucide-react";
import { personal } from "@/data/personal";
import { Container } from "@/components/layout/Container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CopyEmail } from "./CopyEmail";

const rows = [
  { label: "Email", value: personal.email, href: `mailto:${personal.email}`, Icon: Mail, external: false },
  { label: "Phone", value: personal.phone, href: personal.phoneHref, Icon: Phone, external: false },
  { label: "GitHub", value: "github.com/demonDivesh", href: personal.github, Icon: GithubIcon, external: true },
  { label: "LinkedIn", value: "linkedin.com/in/-divesh-sharma", href: personal.linkedin, Icon: LinkedinIcon, external: true },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative isolate overflow-hidden border-t border-line py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(ellipse_at_top,rgb(137_155_255/0.12),transparent_70%)]"
      />
      <Container>
        <Reveal>
          <SectionHeading
            id="contact-heading"
            description="I'm always interested in connecting with engineers, recruiters, and people building meaningful technology."
          >
            Have an interesting problem to solve? Let&apos;s build something.
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <a
            href={`mailto:${personal.email}`}
            className="group inline-block font-display text-[clamp(0.95rem,4.7vw,2.75rem)] [overflow-wrap:anywhere] font-semibold tracking-tight text-fg underline decoration-line-strong decoration-1 underline-offset-[10px] transition hover:decoration-accent"
          >
            {personal.email}
          </a>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <CopyEmail email={personal.email} />
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-16">
          <ul className="grid divide-y divide-line border-y border-line md:grid-cols-2 md:divide-y-0">
            {rows.map(({ label, value, href, Icon, external }, i) => (
              <li key={label} className={i >= 2 ? "md:border-t md:border-line" : ""}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-h-16 items-center gap-4 px-1 py-4 transition-colors hover:bg-white/[0.02] md:px-3"
                >
                  <Icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block font-mono text-xs text-fg-3">{label}</span>
                    <span className="block text-fg [overflow-wrap:anywhere] transition-colors group-hover:text-accent">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
