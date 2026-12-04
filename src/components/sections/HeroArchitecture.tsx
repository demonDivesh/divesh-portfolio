"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type NodeId = "ds" | "gateway" | "redis" | "svc-a" | "svc-b" | "svc-c";

interface ArchNode {
  id: NodeId;
  label: string;
  x: number;
  y: number;
  w: number;
  note: string;
}

const nodes: ArchNode[] = [
  { id: "ds", label: "DS", x: 220, y: 220, w: 84, note: "origin of every request path" },
  { id: "gateway", label: "API Gateway", x: 112, y: 100, w: 134, note: "routes, authenticates, balances" },
  { id: "redis", label: "Redis", x: 336, y: 100, w: 100, note: "token-bucket rate limiting" },
  { id: "svc-a", label: "Service A", x: 84, y: 350, w: 112, note: "backend service, health checked" },
  { id: "svc-b", label: "Service B", x: 220, y: 380, w: 112, note: "backend service, health checked" },
  { id: "svc-c", label: "Service C", x: 356, y: 350, w: 112, note: "backend service, health checked" },
];

const edges: Array<[NodeId, NodeId]> = [
  ["ds", "gateway"],
  ["ds", "redis"],
  ["gateway", "redis"],
  ["gateway", "svc-a"],
  ["ds", "svc-b"],
  ["redis", "svc-c"],
  ["ds", "svc-a"],
  ["ds", "svc-c"],
];

const chips: Array<{ label: string; className: string; delay: string }> = [
  { label: "python", className: "left-[2%] top-[34%]", delay: "0s" },
  { label: "fastapi", className: "right-[2%] top-[34%]", delay: "-2s" },
  { label: "postgresql", className: "left-[3%] top-[60%]", delay: "-4s" },
  { label: "docker", className: "right-[3%] top-[60%]", delay: "-1s" },
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<NodeId, ArchNode>;

export function HeroArchitecture() {
  const [hovered, setHovered] = useState<NodeId | null>(null);
  const focus = hovered ? byId[hovered] : null;

  return (
    <figure className="relative mx-auto w-full max-w-[520px]">
      <div className="relative aspect-square rounded-xl border border-line bg-bg-2/60">
        <svg viewBox="0 0 440 440" className="absolute inset-0 size-full" role="img" aria-label="Illustrative system architecture: a central DS node connected to an API gateway, Redis and three backend services.">
          <defs>
            <radialGradient id="ds-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#899BFF" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#899BFF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="220" cy="220" r="120" fill="url(#ds-glow)" />

          {edges.map(([a, b]) => {
            const from = byId[a];
            const to = byId[b];
            const lit = hovered === a || hovered === b;
            return (
              <line
                key={`${a}-${b}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                className="flow-path"
                stroke={lit ? "#6EE7D8" : "#899BFF"}
                strokeOpacity={lit ? 0.95 : 0.35}
                strokeWidth={lit ? 1.6 : 1.1}
              />
            );
          })}

          {nodes.map((n) => {
            const isDs = n.id === "ds";
            const h = isDs ? 84 : 38;
            const isActive = hovered === n.id;
            return (
              <g
                key={n.id}
                tabIndex={0}
                role="img"
                aria-label={`${n.label}: ${n.note}`}
                onPointerEnter={() => setHovered(n.id)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(n.id)}
                onBlur={() => setHovered(null)}
                className="cursor-default outline-none [&:focus-visible>rect]:stroke-accent-2"
              >
                <rect
                  x={n.x - n.w / 2}
                  y={n.y - h / 2}
                  width={n.w}
                  height={h}
                  rx={isDs ? 14 : 8}
                  fill={isDs ? "#171d2b" : "#141922"}
                  stroke={isActive || isDs ? "#899BFF" : "rgba(255,255,255,0.18)"}
                  strokeWidth={isDs ? 1.5 : 1}
                  className="transition-[stroke] duration-200"
                />
                <text
                  x={n.x}
                  y={n.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#F5F7FA"
                  style={{
                    fontFamily: "var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif",
                    fontWeight: isDs ? 700 : 500,
                    fontSize: isDs ? 30 : 14,
                    letterSpacing: isDs ? -1 : 0,
                  }}
                >
                  {n.label}
                  {isDs ? <tspan fill="#899BFF">.</tspan> : null}
                </text>
              </g>
            );
          })}
        </svg>

        {chips.map((c) => (
          <span
            key={c.label}
            aria-hidden="true"
            style={{ animationDelay: c.delay }}
            className={cn(
              "float-chip absolute hidden rounded border border-line bg-bg/70 px-2 py-1 font-mono text-[11px] text-fg-3 backdrop-blur-sm sm:block",
              c.className,
            )}
          >
            {c.label}
          </span>
        ))}
      </div>

      <figcaption
        aria-live="polite"
        className="mt-3 min-h-[2.75rem] rounded-lg border border-line bg-bg-2 px-4 py-2.5 font-mono text-xs leading-relaxed text-fg-2"
      >
        <span className="text-accent-2">$</span>{" "}
        {focus ? `${focus.label.toLowerCase().replace(/ /g, "-")} → ${focus.note}` : "hover or focus a node to inspect it"}
        <span className="sr-only">. Illustrative diagram, not a claim of production infrastructure.</span>
      </figcaption>
    </figure>
  );
}
