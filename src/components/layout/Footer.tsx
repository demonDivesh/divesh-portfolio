import Link from "next/link";
import { navLinks, personal } from "@/data/personal";
import { Container } from "./Container";
import { CurrentYear } from "./CurrentYear";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-2/40">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto] md:items-start">
          <div>
            <Link href="/#home" aria-label="Back to top" className="inline-flex min-h-11 items-center font-display text-3xl font-bold tracking-tighter">
              DS<span className="text-accent">.</span>
            </Link>
            <p className="mt-4 font-display text-lg text-fg">{personal.name}</p>
            <p className="mt-1 max-w-sm text-sm text-fg-2">{personal.title}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-flex min-h-11 items-center text-fg-2 transition hover:text-fg">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <SocialLinks withEmail className="-ml-3 md:ml-0" />
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-fg-3 sm:flex-row sm:items-center sm:justify-between">
          <p>Designed with curiosity. Built with purpose.</p>
          <p>
            © <CurrentYear /> {personal.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
