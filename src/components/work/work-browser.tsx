"use client";

import { useState } from "react";
import { WorkCard, type WorkSummary } from "./work-card";
import { cn, rise } from "@/lib/utils";

const filters = [
  { key: "all", label: "All" },
  { key: "automation", label: "Automations" },
  { key: "web", label: "Web apps" },
  { key: "tool", label: "Dev tools" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

export function WorkBrowser({ items }: { items: WorkSummary[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const shown = filter === "all" ? items : items.filter((w) => w.type === filter);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects"
        className="rise mb-6 inline-flex max-w-full overflow-x-auto rounded-full bg-surface p-1 shadow-card ring-1 ring-border [scrollbar-width:none]"
        style={rise(1)}
      >
        {filters.map((f) => {
          const count = f.key === "all" ? items.length : items.filter((w) => w.type === f.key).length;
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.key)}
              className={cn(
                "inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-[13px] font-medium sm:px-4 transition-[background-color,color] duration-300 ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active ? "bg-ink text-ink-fg" : "text-fg-muted hover:text-fg"
              )}
            >
              {f.label}
              <span
                className={cn(
                  "hidden font-mono text-[10.5px] tabular-nums sm:inline",
                  active ? "text-ink-fg/60" : "text-fg-subtle"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5 min-[1800px]:grid-cols-4">
        {shown.map((w, i) => (
          <li key={w.slug} className="rise" style={rise(i + 2)}>
            <WorkCard work={w} eager={i < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}
