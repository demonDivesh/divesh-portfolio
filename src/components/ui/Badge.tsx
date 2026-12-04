import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-fg-2",
        className,
      )}
    >
      {children}
    </span>
  );
}
