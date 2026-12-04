import { VisualFrame } from "./VisualFrame";

const steps = [
  { label: "Client", note: "sends request" },
  { label: "API Gateway", note: "routes + validates" },
  { label: "Redis Rate Limiter", note: "token bucket" },
  { label: "Authentication", note: "JWT" },
  { label: "Backend Services", note: "round-robin" },
];

export function GatewayVisual() {
  return (
    <VisualFrame title="request-path.diagram" caption="Illustrative request path through the gateway.">
      <ol aria-label="Request path: Client, API Gateway, Redis Rate Limiter, Authentication, Backend Services" className="mx-auto flex max-w-sm flex-col items-stretch">
        {steps.map((step, i) => {
          const isRedis = step.label.startsWith("Redis");
          const isLast = i === steps.length - 1;
          return (
            <li key={step.label} className="flex flex-col items-center">
              <div
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 ${
                  i === 1 ? "border-accent/60 bg-accent/[0.07]" : "border-line bg-card"
                }`}
              >
                <span className="font-display text-[15px] font-medium text-fg">{step.label}</span>
                <span className="font-mono text-[11px] text-fg-3">{step.note}</span>
              </div>

              {isRedis ? (
                <p className="mt-2 rounded border border-line px-2 py-0.5 font-mono text-[11px] text-accent-2">
                  over quota → HTTP 429
                </p>
              ) : null}

              {isLast ? (
                <ul className="mt-3 flex w-full gap-2" aria-label="Backend instances">
                  {["svc-1", "svc-2", "svc-3"].map((s) => (
                    <li key={s} className="flex-1 rounded border border-line bg-bg px-2 py-1.5 text-center font-mono text-[11px] text-fg-2">
                      {s}
                    </li>
                  ))}
                </ul>
              ) : (
                <span aria-hidden="true" className="link-v my-1.5 h-7" />
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-5 text-center font-mono text-[11px] text-fg-3">health checks · circuit breaker · docker compose</p>
    </VisualFrame>
  );
}
