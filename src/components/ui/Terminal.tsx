import { cn } from "@/lib/utils";

export interface TerminalLine {
  kind: "cmd" | "out";
  text: string;
}

export function Terminal({ title, lines, className }: { title: string; lines: TerminalLine[]; className?: string }) {
  return (
    <figure
      className={cn("overflow-hidden rounded-lg border border-line bg-bg-2 font-mono text-[13px] leading-relaxed", className)}
    >
      <figcaption className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-xs text-fg-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="ml-2">{title}</span>
      </figcaption>
      <div className="space-y-1 p-4" aria-hidden="true">
        {lines.map((line, i) => (
          <p key={i} className={line.kind === "cmd" ? "text-fg" : "pl-4 text-fg-2"}>
            {line.kind === "cmd" ? <span className="mr-2 text-accent-2">$</span> : null}
            {line.text}
          </p>
        ))}
        <p>
          <span className="mr-2 text-accent-2">$</span>
          <span className="caret" />
        </p>
      </div>
    </figure>
  );
}
