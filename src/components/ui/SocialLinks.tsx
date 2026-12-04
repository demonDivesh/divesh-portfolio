import { Mail } from "lucide-react";
import { personal } from "@/data/personal";
import { GithubIcon, LinkedinIcon } from "./icons";
import { cn } from "@/lib/utils";

const item =
  "inline-flex size-11 items-center justify-center rounded-md text-fg-2 transition hover:bg-white/[0.06] hover:text-fg";

export function SocialLinks({ withEmail = false, className }: { withEmail?: boolean; className?: string }) {
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      <li>
        <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={item}>
          <GithubIcon className="size-5" />
        </a>
      </li>
      <li>
        <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={item}>
          <LinkedinIcon className="size-5" />
        </a>
      </li>
      {withEmail ? (
        <li>
          <a href={`mailto:${personal.email}`} aria-label="Send an email" className={item}>
            <Mail className="size-5" aria-hidden="true" />
          </a>
        </li>
      ) : null}
    </ul>
  );
}
