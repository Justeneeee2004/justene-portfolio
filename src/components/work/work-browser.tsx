"use client";

import { useState } from "react";
import { WorkCard, type WorkSummary } from "./work-card";
import { cn } from "@/lib/utils";

const filters = [
  { key: "all", label: "All" },
  { key: "automation", label: "Automations" },
  { key: "web", label: "Web apps" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

export function WorkBrowser({ items }: { items: WorkSummary[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const shown = filter === "all" ? items : items.filter((w) => w.type === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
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
                "inline-flex h-9 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]",
                active
                  ? "border-accent bg-accent text-bg"
                  : "border-border text-fg-muted hover:bg-bg-muted hover:text-fg"
              )}
            >
              {f.label}
              <span className={cn("text-xs tabular-nums", active ? "text-bg/80" : "text-fg-subtle")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((w, i) => (
          <li key={w.slug}>
            <WorkCard work={w} priority={i < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}
