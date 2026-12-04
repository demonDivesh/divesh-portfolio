import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  download?: string;
  className?: string;
}

export const buttonBase =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition duration-200 active:translate-y-px";

export const buttonVariants: Record<Variant, string> = {
  primary: "bg-accent text-bg hover:bg-[#a3b2ff]",
  secondary: "border border-line-strong text-fg hover:border-accent/60 hover:bg-white/[0.04]",
  ghost: "text-fg-2 hover:text-fg",
};

export function Button({ href, children, variant = "primary", external, download, className }: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(buttonBase, buttonVariants[variant], className)}
      {...(download ? { download } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
