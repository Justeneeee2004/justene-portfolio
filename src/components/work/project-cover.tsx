import type { WorkType } from "@/lib/data/work";
import { cn } from "@/lib/utils";

// Drawn cover for projects without a screenshot: a small workflow graph for
// automations, a page wireframe for web apps, a terminal for dev tools. The layout
// is seeded from the slug, so each project gets its own drawing and it never
// changes between builds.

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 160;
const H = 100;

function WorkflowDrawing({ slug }: { slug: string }) {
  const rand = seeded(hash(slug));
  const columns = 4;
  const nodes: { x: number; y: number; col: number }[] = [];
  for (let c = 0; c < columns; c++) {
    const count = c === 0 || c === columns - 1 ? 1 : rand() > 0.4 ? 2 : 1;
    for (let k = 0; k < count; k++) {
      const x = 26 + c * 36 + (rand() - 0.5) * 6;
      const y = count === 1 ? 50 + (rand() - 0.5) * 18 : (k === 0 ? 33 : 67) + (rand() - 0.5) * 8;
      nodes.push({ x, y, col: c });
    }
  }
  const edges: [number, number][] = [];
  nodes.forEach((a, i) =>
    nodes.forEach((b, j) => {
      if (b.col === a.col + 1) edges.push([i, j]);
    })
  );
  const accent = Math.floor(rand() * nodes.length);
  const size = 13;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
      {edges.map(([i, j]) => {
        const a = nodes[i];
        const b = nodes[j];
        const x1 = a.x + size / 2;
        const x2 = b.x - size / 2;
        const mid = (x1 + x2) / 2;
        return (
          <path
            key={`${i}-${j}`}
            d={`M${x1},${a.y} C${mid},${a.y} ${mid},${b.y} ${x2},${b.y}`}
            fill="none"
            stroke="var(--fg-subtle)"
            strokeOpacity={0.55}
            strokeWidth={1}
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
            className="cover-flow"
          />
        );
      })}
      {nodes.map((n, i) => (
        <g key={i}>
          <rect
            x={n.x - size / 2}
            y={n.y - size / 2}
            width={size}
            height={size}
            rx={3.2}
            fill="var(--surface)"
            stroke={i === accent ? "var(--accent)" : "var(--border-strong)"}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx={n.x}
            cy={n.y}
            r={i === accent ? 2.1 : 1.5}
            fill={i === accent ? "var(--accent)" : "var(--fg-subtle)"}
          />
        </g>
      ))}
    </svg>
  );
}

function PageDrawing({ slug }: { slug: string }) {
  const rand = seeded(hash(slug));
  const lines = [0.7, 0.55, 0.62].map((w) => w - rand() * 0.18);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
      <rect
        x={30}
        y={14}
        width={100}
        height={72}
        rx={5}
        fill="var(--surface)"
        stroke="var(--border-strong)"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={30}
        y1={24}
        x2={130}
        y2={24}
        stroke="var(--border-strong)"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      {[0, 1, 2].map((d) => (
        <circle key={d} cx={36 + d * 4.5} cy={19} r={1.2} fill="var(--fg-subtle)" />
      ))}
      <rect x={38} y={31} width={84} height={22} rx={3} fill="var(--accent)" fillOpacity={0.14} />
      <rect x={43} y={37} width={84 * lines[0] * 0.6} height={3.2} rx={1.6} fill="var(--accent)" fillOpacity={0.7} />
      <rect
        x={43}
        y={43.5}
        width={84 * lines[1] * 0.5}
        height={2.2}
        rx={1.1}
        fill="var(--fg-subtle)"
        fillOpacity={0.6}
      />
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <rect x={38 + c * 29} y={59} width={26} height={19} rx={2.5} fill="var(--bg-muted)" />
          <rect
            x={41 + c * 29}
            y={63}
            width={20 * lines[c]}
            height={2}
            rx={1}
            fill="var(--fg-subtle)"
            fillOpacity={0.55}
          />
        </g>
      ))}
    </svg>
  );
}

function TerminalDrawing({ slug }: { slug: string }) {
  const rand = seeded(hash(slug));
  // Commands start at the prompt; output lines are indented and fainter.
  const rows = Array.from({ length: 5 }, (_, i) => {
    const command = i === 0 || rand() > 0.55;
    return { command, width: command ? 22 + rand() * 34 : 30 + rand() * 44 };
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
      <rect
        x={30}
        y={14}
        width={100}
        height={72}
        rx={5}
        fill="var(--surface)"
        stroke="var(--border-strong)"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={30}
        y1={24}
        x2={130}
        y2={24}
        stroke="var(--border-strong)"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      {[0, 1, 2].map((d) => (
        <circle key={d} cx={36 + d * 4.5} cy={19} r={1.2} fill="var(--fg-subtle)" />
      ))}
      {rows.map((r, i) => {
        const y = 32.5 + i * 8.5;
        return (
          <g key={i}>
            {r.command && (
              <path
                d={`M38,${y - 2} l2.4,2 l-2.4,2`}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={1}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            )}
            <rect
              x={r.command ? 44 : 47}
              y={y - 1.1}
              width={r.width}
              height={2.2}
              rx={1.1}
              fill="var(--fg-subtle)"
              fillOpacity={r.command ? 0.7 : 0.4}
            />
          </g>
        );
      })}
      <path d="M38,74.5 l2.4,2 l-2.4,2" fill="none" stroke="var(--accent)" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <rect x={44} y={73.6} width={3.4} height={5.8} rx={0.6} fill="var(--accent)" fillOpacity={0.85} />
    </svg>
  );
}

/**
 * With `result`, the cover leads with the project's headline result in large type
 * and the drawing sits faintly behind it. Without it, the drawing fills the cover.
 */
export function ProjectCover({
  slug,
  type,
  result,
  className,
}: {
  slug: string;
  type: WorkType;
  result?: string | null;
  className?: string;
}) {
  const drawing =
    type === "web" ? (
      <PageDrawing slug={slug} />
    ) : type === "tool" ? (
      <TerminalDrawing slug={slug} />
    ) : (
      <WorkflowDrawing slug={slug} />
    );
  return (
    <div
      className={cn(
        "@container relative h-full w-full overflow-hidden",
        type === "web"
          ? "bg-[color-mix(in_srgb,#7c8a6a_10%,var(--bg-muted))]"
          : type === "tool"
            ? "bg-[color-mix(in_srgb,var(--fg)_6%,var(--bg-muted))]"
            : "bg-[color-mix(in_srgb,var(--accent)_8%,var(--bg-muted))]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="bg-grid-dots absolute inset-0 opacity-70 [mask-image:radial-gradient(75%_70%_at_50%_50%,black,transparent)]"
      />
      {result ? (
        <>
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 h-[68%] w-[64%] opacity-60 transition-transform duration-700 ease-out-expo [mask-image:linear-gradient(to_bottom_left,black_35%,transparent_85%)] group-hover:scale-[1.05]"
          >
            {drawing}
          </div>
          <div className="relative flex h-full flex-col justify-between p-[6.5cqi]">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Result
            </p>
            <p className="max-w-[92%] font-serif text-[clamp(1.1rem,6.2cqi,2.4rem)] leading-[1.12] tracking-[-0.02em] text-fg text-balance">
              {result}
            </p>
          </div>
        </>
      ) : (
        <div className="absolute inset-0 p-[6%] transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
          {drawing}
        </div>
      )}
    </div>
  );
}
