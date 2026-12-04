import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  id: string;
  children: ReactNode;
  description?: string;
  className?: string;
}

export function SectionHeading({ id, children, description, className }: Props) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2 id={id} className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1.05] text-fg">
        {children}
      </h2>
      {description ? <p className="mt-5 max-w-2xl text-lg text-fg-2">{description}</p> : null}
    </div>
  );
}
