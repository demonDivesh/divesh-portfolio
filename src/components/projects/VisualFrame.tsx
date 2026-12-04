import type { ReactNode } from "react";

/** Shared window chrome so the three project visuals read as one family. */
export function VisualFrame({ title, caption, children }: { title: string; caption: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-bg-2">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="ml-2 truncate font-mono text-xs text-fg-3">{title}</span>
      </div>
      <div className="bg-[radial-gradient(ellipse_at_top,rgb(137_155_255/0.07),transparent_65%)] p-5 sm:p-7">{children}</div>
      <figcaption className="border-t border-line px-4 py-2.5 font-mono text-[11px] text-fg-3">{caption}</figcaption>
    </figure>
  );
}
