import { VisualFrame } from "./VisualFrame";

// Decorative sample curve for the mockup only; these are not measured values.
const bars = [8, 12, 15, 21, 26, 30, 38, 43, 52, 58, 67, 74];

export function ExtensionVisual() {
  return (
    <VisualFrame
      title="claude.ai · Claude Meter popup"
      caption="Sample values for illustration. All figures are estimates, not official Anthropic token counts."
    >
      <div className="mx-auto max-w-sm rounded-lg border border-line bg-card">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="font-display text-[15px] font-medium">Claude Meter</span>
          <span className="rounded border border-accent-2/40 px-2 py-0.5 font-mono text-[11px] text-accent-2">
            estimate
          </span>
        </div>

        <div className="space-y-5 p-4">
          <div>
            <p className="font-mono text-[11px] text-fg-3">Estimated tokens in this chat</p>
            <p className="mt-1 font-display text-3xl font-semibold tracking-tight">
              ≈ 18.4k <span className="font-mono text-xs font-normal text-fg-3">est.</span>
            </p>
          </div>

          <div>
            <div className="flex items-baseline justify-between font-mono text-[11px] text-fg-3">
              <span>Estimated context used</span>
              <span>≈ 46% est.</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" role="presentation">
              <div className="h-full w-[46%] rounded-full bg-accent" />
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] text-fg-3">Estimated context growth per message</p>
            <div className="mt-3 flex h-24 items-end gap-1.5" role="img" aria-label="Sample bar chart of estimated context growth rising across twelve messages">
              {bars.map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-sm ${i === bars.length - 1 ? "bg-accent-2" : "bg-accent/55"}`}
                />
              ))}
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-fg-3">
              <span>msg 1</span>
              <span>msg 12</span>
            </div>
          </div>
        </div>

        <p className="border-t border-line px-4 py-2.5 font-mono text-[11px] text-fg-3">
          Computed locally. No network requests.
        </p>
      </div>
    </VisualFrame>
  );
}
