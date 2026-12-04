import { VisualFrame } from "./VisualFrame";

const topics = ["Arrays", "Strings", "Linked Lists", "Trees", "Graphs", "Dynamic Programming"];
// Decorative track fills only; the mockup shows no real progress data.
const fills = ["w-3/4", "w-1/2", "w-1/3", "w-2/5", "w-1/4", "w-1/5"];

export function TrackerVisual() {
  return (
    <VisualFrame title="dsa-tracker · dashboard" caption="Interface illustration with no real data or statistics.">
      <div className="grid gap-4 sm:grid-cols-[0.8fr_1.2fr]">
        <ul aria-label="Topic categories" className="space-y-1">
          {topics.map((t, i) => (
            <li
              key={t}
              className={`rounded-md px-3 py-2 text-[13px] ${
                i === 0 ? "bg-accent/10 text-fg" : "text-fg-2"
              }`}
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="space-y-3">
          <ul className="grid grid-cols-2 gap-2" aria-label="Progress cards">
            {topics.slice(0, 4).map((t, i) => (
              <li key={t} className="rounded-lg border border-line bg-card p-3">
                <p className="truncate text-[13px] text-fg">{t}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10" role="presentation">
                  <div className={`h-full rounded-full bg-accent-2/80 ${fills[i]}`} />
                </div>
              </li>
            ))}
          </ul>

          <div className="overflow-hidden rounded-lg border border-line bg-bg">
            <p className="border-b border-line px-3 py-2 font-mono text-[11px] text-fg-3">practice.py</p>
            <pre className="overflow-x-auto p-3 font-mono text-[12px] leading-relaxed text-fg-2">
              <code>
                <span className="text-accent">def</span> two_sum(nums, target):{"\n"}
                {"    "}seen = {"{}"}{"\n"}
                {"    "}<span className="text-accent">for</span> i, n <span className="text-accent">in</span> enumerate(nums):{"\n"}
                {"        "}...
              </code>
            </pre>
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}
